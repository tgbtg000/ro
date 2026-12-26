-- LO 伺服器：帳號與雲端存檔初始化 SQL
-- 在 Supabase 專案的 SQL Editor 貼上整份執行一次。
-- 內容依序來自 repo server/ 的：cloud-save.sql, player-profiles.sql, friends.sql, cloud-save-protection.sql, cloud-handoff.sql


-- ===== cloud-save.sql =====

begin;

create table public.ro_cloud_saves (
  owner_id uuid primary key references auth.users (id) on delete cascade,
  revision uuid not null default gen_random_uuid(),
  updated_at timestamptz not null default statement_timestamp(),
  save jsonb not null,
  constraint ro_cloud_save_format check ((
    save ->> 'format' = 'ro-survivors-save'
    and save -> 'version' = '1'::jsonb
    and jsonb_typeof(save -> 'data' -> 'ro-survivors.characters.v1') = 'array'
    and octet_length(save::text) <= 16777216
  ) is true)
);

alter table public.ro_cloud_saves enable row level security;
revoke all on public.ro_cloud_saves from public, anon, authenticated;
grant select, insert (owner_id, save), update (save) on public.ro_cloud_saves to authenticated;

create policy ro_cloud_save_owner on public.ro_cloud_saves for all to authenticated
  using (owner_id = (select auth.uid()) and (select auth.jwt()) ->> 'is_anonymous' is distinct from 'true')
  with check (owner_id = (select auth.uid()) and (select auth.jwt()) ->> 'is_anonymous' is distinct from 'true');

create function public.ro_cloud_save_set_revision()
returns trigger
language plpgsql
set search_path = pg_catalog
as $$
begin
  new.revision := gen_random_uuid();
  new.updated_at := statement_timestamp();
  return new;
end;
$$;

revoke all on function public.ro_cloud_save_set_revision() from public, anon, authenticated;

create trigger ro_cloud_save_set_revision before update on public.ro_cloud_saves
  for each row execute function public.ro_cloud_save_set_revision();

commit;


-- ===== player-profiles.sql =====

begin;

create table public.ro_player_profiles (
  owner_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  handle text not null unique check (handle collate "C" ~ '^[a-z0-9_]{3,20}$')
);

alter table public.ro_player_profiles enable row level security;
revoke all on public.ro_player_profiles from public, anon, authenticated;
grant select, insert (handle) on public.ro_player_profiles to authenticated;

create policy ro_player_profile_owner on public.ro_player_profiles for all to authenticated
  using (owner_id = (select auth.uid()) and (select auth.jwt()) ->> 'is_anonymous' is distinct from 'true')
  with check (owner_id = (select auth.uid()) and (select auth.jwt()) ->> 'is_anonymous' is distinct from 'true');

notify pgrst, 'reload schema';
commit;


-- ===== friends.sql =====

begin;

create table public.ro_game_friendships (
  player_a uuid not null references public.ro_player_profiles (owner_id) on delete cascade,
  player_b uuid not null references public.ro_player_profiles (owner_id) on delete cascade,
  requested_by uuid not null,
  request_id uuid not null unique default gen_random_uuid(),
  requested_at timestamptz not null default statement_timestamp(),
  accepted_at timestamptz,
  primary key (player_a, player_b),
  check (player_a < player_b and requested_by in (player_a, player_b))
);

create index on public.ro_game_friendships (player_b);
alter table public.ro_game_friendships enable row level security;
revoke all on public.ro_game_friendships from public, anon, authenticated;

create function public.ro_friend_actor()
returns uuid
language plpgsql stable
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
begin
  if actor is null or auth.jwt() ->> 'is_anonymous' = 'true' then
    raise exception 'Authenticated player required' using errcode = '42501';
  end if;
  return actor;
end;
$$;

create function public.ro_friend_snapshot()
returns jsonb
language sql stable security definer
set search_path = ''
as $$
  with session as materialized (select public.ro_friend_actor() as actor),
  contacts as (
    select f.request_id, f.requested_at, p.handle,
      case when f.accepted_at is not null then 'friend'
           when f.requested_by = s.actor then 'outgoing'
           else 'incoming' end as status
    from session s
    join public.ro_game_friendships f on s.actor in (f.player_a, f.player_b)
    join public.ro_player_profiles p on p.owner_id =
      case when f.player_a = s.actor then f.player_b else f.player_a end
  )
  select pg_catalog.jsonb_build_object(
    'player_id', (select p.handle from public.ro_player_profiles p, session s where p.owner_id = s.actor),
    'contacts', coalesce(
      (select pg_catalog.jsonb_agg(
        pg_catalog.jsonb_build_object('request_id', c.request_id, 'handle', c.handle, 'status', c.status)
        order by c.handle collate "C", c.requested_at
      ) from contacts c),
      '[]'::jsonb
    )
  );
$$;

create function public.ro_find_friend(player_handle text)
returns jsonb
language sql stable security definer
set search_path = ''
as $$
  with session as materialized (select public.ro_friend_actor() as actor)
  select pg_catalog.jsonb_build_object('handle', p.handle, 'status',
    case when p.owner_id = s.actor then 'self'
         when f.request_id is null then 'available'
         when f.accepted_at is not null then 'friend'
         when f.requested_by = s.actor then 'outgoing'
         else 'incoming' end)
  from session s
  join public.ro_player_profiles caller on caller.owner_id = s.actor
  join public.ro_player_profiles p on p.handle = pg_catalog.lower(pg_catalog.btrim(player_handle) collate "C")
  left join public.ro_game_friendships f
    on f.player_a = least(s.actor, p.owner_id) and f.player_b = greatest(s.actor, p.owner_id);
$$;

create function public.ro_request_friend(player_handle text)
returns text
language plpgsql security definer
set search_path = ''
as $$
declare
  actor uuid := public.ro_friend_actor();
  peer uuid;
  requested record;
begin
  if not exists (select 1 from public.ro_player_profiles where owner_id = actor) then
    return 'profile_required';
  end if;

  select owner_id into peer from public.ro_player_profiles
  where handle = pg_catalog.lower(pg_catalog.btrim(player_handle) collate "C");
  if not found then return 'missing'; end if;
  if peer = actor then return 'self'; end if;

  insert into public.ro_game_friendships as f (player_a, player_b, requested_by)
  values (least(actor, peer), greatest(actor, peer), actor)
  on conflict (player_a, player_b) do update set requested_by = f.requested_by
  returning f.requested_by, f.accepted_at into requested;

  if requested.accepted_at is not null then return 'friend'; end if;
  if requested.requested_by = actor then return 'outgoing'; end if;
  return 'incoming';
end;
$$;

create function public.ro_change_friend(request_id_to_change uuid, friend_action text)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  actor uuid := public.ro_friend_actor();
begin
  if friend_action = 'accept' then
    update public.ro_game_friendships
    set accepted_at = pg_catalog.statement_timestamp()
    where request_id = request_id_to_change
      and actor in (player_a, player_b)
      and requested_by <> actor
      and accepted_at is null;
  else
    delete from public.ro_game_friendships
    where request_id = request_id_to_change
      and actor in (player_a, player_b)
      and (
        (friend_action = 'reject' and requested_by <> actor and accepted_at is null)
        or (friend_action = 'cancel' and requested_by = actor and accepted_at is null)
        or (friend_action = 'remove' and accepted_at is not null)
      );
  end if;
  return found;
end;
$$;

revoke all on function public.ro_friend_actor() from public, anon, authenticated;
revoke all on function public.ro_friend_snapshot() from public, anon, authenticated;
revoke all on function public.ro_find_friend(text) from public, anon, authenticated;
revoke all on function public.ro_request_friend(text) from public, anon, authenticated;
revoke all on function public.ro_change_friend(uuid, text) from public, anon, authenticated;
grant execute on function public.ro_friend_snapshot(), public.ro_find_friend(text),
  public.ro_request_friend(text), public.ro_change_friend(uuid, text) to authenticated;

notify pgrst, 'reload schema';
commit;


-- ===== cloud-save-protection.sql =====

-- Apply after cloud-save.sql. One short-lived play lease per account.
begin;

create table public.ro_cloud_leases (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  session_id uuid not null,
  device_id uuid not null,
  lease_id uuid not null default gen_random_uuid(),
  expires_at timestamptz not null
);

create table public.ro_cloud_history (
  owner_id uuid not null references auth.users(id) on delete cascade,
  revision uuid not null,
  updated_at timestamptz not null,
  archived_at timestamptz not null default clock_timestamp(),
  save jsonb not null,
  primary key (owner_id, revision)
);
create index on public.ro_cloud_history (owner_id, archived_at desc);

alter table public.ro_cloud_leases enable row level security;
alter table public.ro_cloud_history enable row level security;
revoke all on public.ro_cloud_leases, public.ro_cloud_history from public, anon, authenticated;
grant select on public.ro_cloud_history to authenticated;
create policy ro_read_own_history on public.ro_cloud_history for select to authenticated
  using (owner_id = (select auth.uid()) and (select auth.jwt()) ->> 'is_anonymous' is distinct from 'true');

-- Give existing players a recovery point without changing their live revision.
insert into public.ro_cloud_history (owner_id, revision, updated_at, save)
  select owner_id, revision, updated_at, save from public.ro_cloud_saves;

create function public.ro_cloud_actor() returns uuid
language plpgsql stable set search_path = ''
as $$
begin
  if auth.uid() is null or auth.jwt()->>'session_id' is null or auth.jwt()->>'is_anonymous' = 'true' then
    raise exception 'A signed-in player is required' using errcode = '42501';
  end if;
  return auth.uid();
end;
$$;

-- Acquisition, renewal and writes serialize on the same row. A stale token
-- cannot become valid again, even when the same browser later reacquires it.
create function public.ro_cloud_claim(p_device uuid, p_previous uuid default null) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := public.ro_cloud_actor();
  session_key uuid := (auth.jwt()->>'session_id')::uuid;
  token uuid;
  head jsonb;
begin
  insert into public.ro_cloud_leases as l (owner_id, session_id, device_id, expires_at)
  values (actor, session_key, p_device, clock_timestamp() + interval '60 seconds')
  on conflict (owner_id) do update set
    session_id = excluded.session_id, device_id = excluded.device_id,
    lease_id = case when l.expires_at <= clock_timestamp() or l.session_id <> excluded.session_id
                    then gen_random_uuid() else l.lease_id end,
    expires_at = clock_timestamp() + interval '60 seconds'
  where l.expires_at <= clock_timestamp()
     -- Email re-verification can rotate the Auth session on this same device.
     or (l.device_id = excluded.device_id and (l.session_id = excluded.session_id or l.lease_id = p_previous))
  returning lease_id into token;
  if not found then return '{"locked":true}'::jsonb; end if;
  select jsonb_build_object('revision', revision, 'updated_at', updated_at)
    into head from public.ro_cloud_saves where owner_id = actor;
  return jsonb_build_object('lease_id',token,'head',head);
end;
$$;

create function public.ro_cloud_release(p_lease uuid) returns boolean
language plpgsql security definer set search_path = ''
as $$
begin
  delete from public.ro_cloud_leases
    where owner_id = public.ro_cloud_actor() and lease_id = p_lease
      and session_id = (auth.jwt()->>'session_id')::uuid;
  return found;
end;
$$;

create function public.ro_cloud_commit(
  p_lease uuid, p_revision uuid, p_save jsonb default null,
  p_restore uuid default null, p_manual boolean default false
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := public.ro_cloud_actor();
  previous public.ro_cloud_saves%rowtype;
  next_save jsonb := p_save;
  head jsonb;
begin
  perform 1 from public.ro_cloud_leases where owner_id = actor
    and session_id = (auth.jwt()->>'session_id')::uuid
    and lease_id = p_lease and expires_at > clock_timestamp() for update;
  if not found then return '{"locked":true}'::jsonb; end if;

  select * into previous from public.ro_cloud_saves where owner_id = actor for update;
  if previous.revision is distinct from p_revision then return '{"conflict":true}'::jsonb; end if;
  if p_restore is not null then
    select save into next_save from public.ro_cloud_history
      where owner_id = actor and revision = p_restore;
    if not found then return '{"conflict":true}'::jsonb; end if;
  end if;
  if previous.revision is null then
    insert into public.ro_cloud_saves (owner_id, save) values (actor, next_save)
      returning jsonb_build_object('revision',revision,'updated_at',updated_at) into head;
    return head;
  end if;

  -- Ignore timestamps in an otherwise identical upload.
  if previous.save->'data' = next_save->'data' then
    return jsonb_build_object('revision',previous.revision,'updated_at',previous.updated_at);
  end if;
  if p_restore is not null or p_manual or not exists (
    select 1 from public.ro_cloud_history where owner_id = actor
      and archived_at > clock_timestamp() - interval '5 minutes'
  ) then
    insert into public.ro_cloud_history (owner_id, revision, updated_at, save)
      values (actor, previous.revision, previous.updated_at, previous.save)
      on conflict (owner_id, revision) do nothing;
    delete from public.ro_cloud_history where owner_id = actor and revision in (
      select revision from public.ro_cloud_history where owner_id = actor
      order by archived_at desc, revision desc offset 10
    );
  end if;
  update public.ro_cloud_saves set save = next_save where owner_id = actor
    returning jsonb_build_object('revision',revision,'updated_at',updated_at) into head;
  return head;
end;
$$;

revoke all on function public.ro_cloud_actor(), public.ro_cloud_claim(uuid,uuid),
  public.ro_cloud_release(uuid), public.ro_cloud_commit(uuid,uuid,jsonb,uuid,boolean)
  from public, anon, authenticated;
grant execute on function public.ro_cloud_claim(uuid,uuid), public.ro_cloud_release(uuid),
  public.ro_cloud_commit(uuid,uuid,jsonb,uuid,boolean) to authenticated;
-- Existing saves retain their revision, owner and read policy. All writers,
-- including manual backups, must hold a lease and match the current revision.
revoke insert (owner_id,save), update (save) on public.ro_cloud_saves from authenticated;
notify pgrst, 'reload schema';
commit;


-- ===== cloud-handoff.sql =====

-- Apply after cloud-save-protection.sql. Realtime is only a notification path.
begin;

create table public.ro_cloud_handoffs (
  owner_id uuid primary key references public.ro_cloud_leases(owner_id) on delete cascade,
  request_id uuid not null,
  source_lease uuid not null,
  target_session uuid not null,
  target_device uuid not null,
  requested_at timestamptz not null default clock_timestamp()
);
alter table public.ro_cloud_handoffs enable row level security;
revoke all on public.ro_cloud_handoffs from public, anon, authenticated;

-- Only the database publishes handoff events. Never send a save or a credential.
create policy ro_play_notifications on realtime.messages for select to authenticated
  using (extension = 'broadcast' and topic = (select realtime.topic())
    and (select auth.jwt()) ->> 'is_anonymous' is distinct from 'true'
    and (select realtime.topic()) = 'ro-play:' || (select auth.uid())::text);

create or replace function public.ro_cloud_handoff(
  p_action text, p_device uuid, p_request uuid, p_lease uuid default null
) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := public.ro_cloud_actor();
  session_key uuid := (auth.jwt()->>'session_id')::uuid;
  current_play public.ro_cloud_leases%rowtype;
  transfer public.ro_cloud_handoffs%rowtype;
  topic text := 'ro-play:' || actor::text;
  now_at timestamptz;
  pending boolean;
  requester boolean;
begin
  if p_device is null or p_request is null or p_action is null
     or p_action not in ('request','status','check','finish','force') then
    raise exception 'Invalid handoff' using errcode = '22023';
  end if;
  -- Same lock order as ro_cloud_commit. A write that started first finishes
  -- before ownership moves. Every later write needs the newly rotated token.
  select * into current_play from public.ro_cloud_leases where owner_id = actor for update;
  now_at := clock_timestamp();
  if not found or current_play.expires_at <= now_at then return 'available'; end if;
  select * into transfer from public.ro_cloud_handoffs where owner_id = actor;
  pending := found and transfer.source_lease = current_play.lease_id
    and transfer.requested_at > now_at - interval '20 seconds';
  requester := pending and transfer.request_id = p_request
    and transfer.target_session = session_key and transfer.target_device = p_device;

  if p_action in ('request','status','force') then
    if current_play.session_id = session_key and current_play.device_id = p_device then
      return 'available';
    end if;
    if p_action = 'request' then
      if requester then return 'waiting'; end if;
      if pending then return 'busy'; end if;
      insert into public.ro_cloud_handoffs
        (owner_id, request_id, source_lease, target_session, target_device, requested_at)
      values (actor, p_request, current_play.lease_id, session_key, p_device, now_at)
      on conflict (owner_id) do update set
        request_id = excluded.request_id, source_lease = excluded.source_lease,
        target_session = excluded.target_session, target_device = excluded.target_device,
        requested_at = excluded.requested_at;
      perform realtime.send(jsonb_build_object('request',p_request), 'prepare', topic, true);
      return 'waiting';
    end if;
    if not requester then return 'stale'; end if;
    if p_action = 'status' or now_at < transfer.requested_at + interval '4 seconds' then return 'waiting'; end if;
  else
    if not pending or transfer.request_id <> p_request
       or current_play.lease_id is distinct from p_lease
       or current_play.device_id <> p_device or current_play.session_id <> session_key then
      return 'stale';
    end if;
    if p_action = 'check' then return 'ready'; end if;
  end if;

  -- Keep the exact handoff point even if the next device saves immediately.
  insert into public.ro_cloud_history (owner_id, revision, updated_at, save)
    select owner_id, revision, updated_at, save from public.ro_cloud_saves s
    where s.owner_id = actor and not exists (
      select 1 from public.ro_cloud_history h where h.owner_id = actor and h.revision = s.revision
    )
    on conflict (owner_id, revision) do nothing;
  if found then
    delete from public.ro_cloud_history where owner_id = actor and revision in (
      select revision from public.ro_cloud_history where owner_id = actor
      order by archived_at desc, revision desc offset 10
    );
  end if;
  update public.ro_cloud_leases set
    lease_id = gen_random_uuid(), session_id = transfer.target_session,
    device_id = transfer.target_device, expires_at = clock_timestamp() + interval '60 seconds'
  where owner_id = actor;
  delete from public.ro_cloud_handoffs where owner_id = actor;
  perform realtime.send(jsonb_build_object('request',p_request), 'moved', topic, true);
  return 'moved';
end;
$$;

revoke all on function public.ro_cloud_handoff(text,uuid,uuid,uuid) from public, anon, authenticated;
grant execute on function public.ro_cloud_handoff(text,uuid,uuid,uuid) to authenticated;
notify pgrst, 'reload schema';
commit;


notify pgrst, 'reload schema';

-- LO server device-fix additions (2026-12-26)
-- The frontend currently runs with saveProtection/liveHandoff disabled, so
-- cloud saves write ro_cloud_saves directly under the owner RLS policy.
-- Restore the direct-write grants that cloud-save-protection.sql revoked.
grant insert (owner_id, save), update (save) on public.ro_cloud_saves to authenticated;

-- confirmedImports manual replace path (only used if protection is re-enabled).
create or replace function public.ro_cloud_replace(p_lease uuid, p_revision uuid, p_save jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if p_revision is null or p_save is null then
    raise exception 'An existing revision and full save are required' using errcode = '22023';
  end if;
  return public.ro_cloud_commit(p_lease, p_revision, p_save, null, true);
end;
$$;
revoke all on function public.ro_cloud_replace(uuid,uuid,jsonb) from public, anon, authenticated;
grant execute on function public.ro_cloud_replace(uuid,uuid,jsonb) to authenticated;

notify pgrst, 'reload schema';
