// Third-job story stage (LO server): "The Counterseal and the Sphinx's Riddle".
// Modelled on the 2nd-job Prontera Castle story stage (prt_castle): a
// storyOnly expedition with cutscene dialogue between fights, a defend
// phase, mini-bosses, a final MVP duel, and the promotion granted in the
// ending cutscene. Continues the Glast Heim rescue: the princess traced the
// stolen royal counterseal to Pharaoh's tomb; the transfer crew hid in the
// Orc Dungeon. Clearing Chapter 3's Sphinx and Orc Dungeon (advanced job,
// Job Lv 50) unlocks this stage in the Chapter 3 tab; clearing it grants
// the third job.

export const THIRD_STORY_ID = "third_story";
export const THIRD_STORY_NAME = "Esfinge profunda: el contrasello";

export function thirdStoryProgress(character) {
  const cleared = character?.stagesCleared ?? [];
  const mvps = character?.mvpsDefeated ?? [];
  return {
    sphinx: cleared.includes("sphinx") || mvps.includes("pharaoh"),
    orcDungeon: cleared.includes("orc_dungeon") || mvps.includes("orc_dungeon_lord"),
    story: cleared.includes(THIRD_STORY_ID),
  };
}

// Story script (soul pt table). Terrain/BGM reuse the Morroc Pyramid pack,
// monsters reuse the Sphinx + Orc Dungeon rosters (no new monster ids).
// Bosses carry no spawn time: the story class releases them between
// cutscenes, like the Biolab story. Boss HP is scaled to story-duel size
// (the 95% expedition adjustment is already included).
const storyBosses = [
  { id: "anubis", hp: 3200000 },
  { id: "orc_dungeon_hero", hp: 4368000 },
  { id: "pharaoh", hp: 7600000 },
];
export const THIRD_STORY_STAGE = {
  map: "pyramid", bgm: "glast", story: "third", storyOnly: true,
  runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  waves: [
    { from: 0, to: 120, pool: ["zerom", "sphinx_matyr", "requiem", "orc_dungeon_zombie"], perSecond: 1.8, maxAlive: 80 },
    { from: 120, to: 420, pool: ["sphinx_matyr", "requiem", "sphinx_mimic", "orc_dungeon_skeleton", "orc_dungeon_zenorc"], perSecond: 2.6, maxAlive: 120 },
    { from: 420, to: 960, pool: ["requiem", "pasana", "sphinx_mimic", "orc_dungeon_zenorc", "orc_dungeon_drainliar"], perSecond: 3.2, maxAlive: 150 },
  ],
  bosses: storyBosses.map(({ id }) => ({ id })),
  bossStats: Object.fromEntries(storyBosses.map(({ id, hp }) =>
    [id, { hp: Math.round(hp * .95 * .08) }])),
  bossDmg: Object.fromEntries(storyBosses.map(({ id }) => [id, .4])),
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 10, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// Per-job closing line from Selene (13 third jobs).
const JOB_LINES = Object.freeze({
  rune_knight: ["Carve your runes deep, Rune Knight. Dragons respect good penmanship.", "盧恩刻深一點，盧恩騎士。龍也尊重字寫得好的人。"],
  royal_guard: ["Stand tall, Royal Guard. The griffin already picked your parking spot.", "挺起胸膛，皇家衛士。獅鷲已經幫你佔好停車位了。"],
  warlock: ["Mind the comet, Warlock. The palace roof was just repaired.", "小心彗星，咒術士。王宮屋頂上個月才修好。"],
  sorcerer: ["The elements answer you now, Sorcerer. Please stop asking them for weather reports.", "元素現在會回應你了，元素使。拜託別再叫它們報天氣。"],
  ranger: ["Run with the wolf, Ranger. He insists on choosing the playlist.", "與狼同行吧，遊俠。牠堅持要自己選歌單。"],
  minstrel: ["Play it loud, Minstrel. Even the Sphinx is tapping a paw.", "大聲演奏吧，宮廷樂師。連獅身人面像都在打拍子。"],
  wanderer: ["Dance on, Wanderer. The moon asked for an encore.", "繼續跳吧，漫遊舞者。月亮說要安可。"],
  arch_bishop: ["Shine gently, Arch Bishop. We are out of spare sunglasses.", "溫柔地發光吧，大主教。備用墨鏡已經發完了。"],
  sura: ["Your fists speak first, Sura. Teach them some manners.", "你的拳頭總是先開口，修羅。教教它們禮貌。"],
  guillotine_cross: ["Swift and silent, Guillotine Cross. The paperwork, sadly, is neither.", "迅捷無聲，十字斬首者。可惜文件作業兩者都不是。"],
  shadow_chaser: ["Chase every shadow, Shadow Chaser. Just return the ones you borrow.", "追逐每一道影子吧，暗影追蹤者。借走的記得還。"],
  mechanic: ["Build it bigger, Mechanic. The insurance office has been notified.", "造得更大吧，機械工匠。保險公司已經收到通知了。"],
  genetic: ["Grow wonders, Genetic. Label the explosive ones this time.", "培育奇蹟吧，基因學者。這次會爆炸的記得貼標籤。"],
});

const names = {
  [THIRD_STORY_NAME]: ["Sphinx Depths: The Counterseal", "獅身人面像深處·王室副印", "Esfinge profunda: o contrasselo", "スフィンクス深層・王室副印"],
  "El altar del contrasello": ["The Counterseal Altar", "副印祭壇", "O altar do contrasselo", "副印の祭壇"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function thirdStoryText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}

export function createThirdStory(Base, { text, actor, music }) {
  const t = (en, zh) => text(en, zh);
  return class ThirdStory extends Base {
    phase = "opening";
    party = {};
    actors = [];
    defeated = 0;
    disposed = false;
    defendUntil = 0;

    constructor(game, assets) {
      super(game);
      this.assets = assets;
      this.next = assets.next;
      this.speakers = {
        princess: { name: t("Princess", "公主"), color: "#e68baa", sprite: "npc_princess_traveler" },
        haru: { name: "Haru", color: "#84baf4", actor: () => this.party.haru },
        lain: { name: "Lain", color: "#e68baa", actor: () => this.party.lain },
        selene: { name: "Selene", color: "#be9ce8", actor: () => this.party.selene },
        sphinx: { name: t("Sphinx (echo)", "獅身人面像（回音）"), color: "#c9a44a", sprite: "osiris" },
        pharaoh: { name: t("Pharaoh", "法老王"), color: "#c9a44a", sprite: "osiris" },
      };
      this.begin();
      this.opening().catch(error => this.sceneError(error));
    }

    destroy() {
      this.disposed = true;
      super.destroy();
    }

    sceneError(error) {
      if (this.disposed) return;
      console.error("Third story scene failed", error);
      this.fadeEl.classList.remove("on");
      this.hush();
      // Never lock the promotion behind a broken cutscene: skip ahead.
      if (this.phase === "ending") this.finish();
      else if (this.phase === "opening") this.startDefend();
      else this.startFight();
    }

    group() {
      const p = this.g.player;
      const spots = { haru: [-90, 40], lain: [90, 40], selene: [0, 110] };
      for (const [name, [dx, dy]] of Object.entries(spots)) {
        const [x, y] = this.walkable(p.x + dx, p.y + dy);
        let member = this.party[name];
        if (!member) {
          member = actor(this.assets[name], x, y, name === "selene" ? "mage" : "gunslinger");
          this.g.entityLayer.addChild(member.p.view);
          this.party[name] = member;
          this.actors.push(member);
        }
        member.p.x = x;
        member.p.y = y;
        member.p.view.visible = true;
        member.face(p.x, p.y);
      }
    }

    hideActors() {
      for (const member of this.actors) (member.p?.view ?? member.view).visible = false;
    }

    // Riddle choice: buttons under the story box; every answer passes.
    choose(options) {
      return new Promise(resolve => {
        const box = document.querySelector("#story .story-box");
        const row = document.createElement("div");
        row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:10px";
        for (const option of options) {
          const button = document.createElement("button");
          button.className = "ro-btn";
          button.textContent = option.label;
          button.onclick = () => { row.remove(); resolve(option); };
          row.appendChild(button);
        }
        box.appendChild(row);
      });
    }

    async opening() {
      const p = this.g.player;
      this.group();
      const princess = this.npc("npc_princess_traveler", p.x, p.y - 120, p.x, p.y);
      this.actors.push(princess);
      await this.wait(.4);
      await this.say("princess", t(
        "Adventurer! I traced the stolen royal counterseal. Pharaoh's tomb held a rubbing of it — and a delivery note. The crew you drove out of the Orc Dungeon fled back here, into the Sphinx depths.",
        "冒險者！我追到失竊王室副印的下落了。法老王的墓裡有副印的拓痕，還有一張送貨單——被你趕出獸人洞窟的押送隊，逃回這裡，躲進獅身人面像深處了。"));
      await this.say("haru", t(
        "Orcs, underground, again. Last time Lain counted the exits and got lost at three.",
        "又是獸人、又是地底。上次 Lain 數出口，數到三就迷路了。"));
      await this.say("lain", t(
        "I was scouting. Thoroughly. In a circle.",
        "我那是在偵察。很徹底地。繞圈偵察。"));
      await this.say("selene", t(
        `The counterseal rests on the altar ahead. Guard it, break their champions, and you will be ready to become a ${this.next.en}. I have already ordered the cake.`,
        `副印就在前方的祭壇上。守住它、擊敗他們的頭目，你就有資格成為${this.next.zh}。蛋糕我都訂好了。`));
      const pick = await this.choose([
        { label: t("For the kingdom! (and cake)", "為了王國！（還有蛋糕）"),
          who: "selene", reply: t("That's the spirit. Mostly cake, but spirit counts.", "就是這個氣勢。雖然大半是蛋糕，但氣勢算數。") },
        { label: t("Do orcs take reservations?", "獸人接受訂位嗎？"),
          who: "haru", reply: t("They do. It's called 'the front line'.", "有，叫做「最前線」。") },
      ]);
      if (this.disposed) return;
      await this.say(pick.who, pick.reply);
      this.hush();
      this.startDefend();
    }

    startDefend() {
      if (this.disposed) return;
      this.hideActors();
      this.phase = "defend";
      this.defendUntil = this.g.time + 90;
      this.quest(t("Guard the counterseal altar: 1:30", "守住副印祭壇：1:30"));
      this.end();
    }

    onKill(enemy) {
      const script = this.g.script;
      if (script.bosses[this.defeated]?.id !== enemy.def.id) return;
      this.defeated++;
      if (this.defeated >= script.bosses.length) {
        this.phase = "ending";
        this.begin();
        this.ending().catch(error => this.sceneError(error));
      } else {
        this.phase = "interlude";
        this.begin();
        this.interlude().catch(error => this.sceneError(error));
      }
    }

    step(dt, cutscene) {
      for (const member of this.actors) member.update?.(dt);
      if (cutscene || this.g.state !== "playing" || this.g.player.dead) return;
      if (this.phase === "defend") {
        const left = Math.max(0, Math.ceil(this.defendUntil - this.g.time));
        this.questText(t(`Guard the counterseal altar: ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`,
          `守住副印祭壇：${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`));
        if (left <= 0) {
          this.phase = "interlude";
          this.begin();
          this.interlude().catch(error => this.sceneError(error));
        }
      }
    }

    async interlude() {
      const game = this.g;
      game.fadeMobs();
      this.questText("");
      game.releaseKeys();
      game.movePath = null;
      this.group();
      await this.wait(.4);
      if (this.defeated === 0) {
        await this.say("lain", t("The altar held! Wait — something big is sniffing the seal…", "祭壇守住了！等等——有個大傢伙在聞副印的味道……"));
        await this.say("selene", t("Anubis, the tomb guardian. He takes deliveries very seriously.", "是阿努比斯，墓穴守護者。他對包裹非常認真。"));
      } else if (this.defeated === 1) {
        await this.say("haru", t("One champion down. The orcs are sending their hero next, aren't they?", "一個頭目倒了。獸人接下來要派他們的英雄了，對吧？"));
        await this.say("lain", t("Front line reservation, party of one hero.", "最前線訂位，英雄一位。"));
      } else {
        await this.say("princess", t("The counterseal! It's warm. And humming. Is it supposed to hum?", "是王室副印！它是熱的，還在嗡嗡響。它應該要嗡嗡響嗎？"));
        await this.say("sphinx", t(
          "WHO TOOK MY DELIVERY? ...Oh. You. The one who beat Pharaoh at 14:00 sharp. Answer my riddle and the seal's power is yours: what grows stronger the more it is shared?",
          "誰拿了我的包裹？……喔，是你，那個在 14:00 整打敗法老王的傢伙。回答我的謎語，副印的力量就歸你：什麼東西越分享越強大？"));
        const pick = await this.choose([
          { label: t("Courage", "勇氣"), reply: t("Correct. Boring, but correct.", "答對了。很無聊，但答對了。") },
          { label: t("Cake", "蛋糕"), reply: t("...Also correct. Selene, this one is dangerous.", "……也算答對。Selene，這傢伙很危險。") },
          { label: t("Card drop rates (50%)", "卡片掉落率（50%）"), reply: t("HA! Three thousand years and nobody said that. Take the power, you menace.", "哈！三千年來沒人這樣答。拿去吧，你這禍害。") },
        ]);
        if (this.disposed) return;
        await this.say("sphinx", pick.reply);
        await this.say("pharaoh", t("Then prove it. One last duel, hero.", "那就證明給我看。最後一場決鬥，英雄。"));
      }
      this.hush();
      this.startFight();
    }

    startFight() {
      if (this.disposed) return;
      this.hideActors();
      this.phase = "fight";
      const game = this.g;
      const next = game.script.bosses[game.nextBoss];
      const spawn = game.spawnPoint();
      if (next && spawn) {
        const boss = game.spawnBoss(next.id, spawn.x, spawn.y);
        if (boss) {
          game.nextBoss++;
          music("boss");
          if (game.nextBoss === game.script.bosses.length) game.clearMobs();
        }
      }
      this.quest(t("Defeat the champions", "擊敗頭目") + `  ${this.defeated}/${game.script.bosses.length}`);
      this.end();
    }

    async ending() {
      const game = this.g;
      game.fadeMobs();
      this.questText("");
      game.releaseKeys();
      game.movePath = null;
      this.group();
      const p = game.player;
      const princess = this.npc("npc_princess_traveler", p.x, p.y - 120, p.x, p.y);
      this.actors.push(princess);
      await this.wait(.4);
      await this.say("princess", t(
        "The counterseal is ours again. The wedding-night mystery is closed — and nobody had to marry a Dark Lord.",
        "王室副印回到我們手上了。婚禮之夜的謎團結案，而且不用任何人嫁給黑暗之王。"));
      await this.say("selene", t(
        "The seal accepts you. Hold out your hand — like last time, but grander. And yes, there is cake after.",
        "副印認可你了。把手伸出來——跟上次一樣，但更隆重。還有，是的，結束後有蛋糕。"));
      const jobLine = JOB_LINES[this.next.id] ?? ["Rise, hero.", "起身吧，英雄。"];
      await this.say("selene", t(jobLine[0], jobLine[1]));
      await this.say("haru", t(
        `Rise, ${this.next.en}. Try not to outshine the palace chandelier.`,
        `起身吧，${this.next.zh}。盡量不要比王宮的水晶吊燈還亮。`));
      this.hush();
      this.finish();
    }

    finish() {
      if (this.disposed) return;
      this.phase = "done";
      // The settle step grants the third job, like W.promotion in the castle.
      this.g.thirdPromotion = this.next.id;
      this.end();
      this.fadeEl.classList.remove("on");
      this.g.storyWin();
    }
  };
}
