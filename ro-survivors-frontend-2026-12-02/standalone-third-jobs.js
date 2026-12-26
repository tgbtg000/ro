// Third jobs (Chapter 3). Skills are adapted from the official RO third-job
// skill lists; gameplay stays Survivors. Bodies reuse the advanced second-job
// sprites until native third-job sprites are imported from client files.
import { glastAdvancement, hasGlastAdvancement } from "./standalone-glast-heim-story.js";
import { hasInjuredPartyMate, sharePartyHealingZone, skillHealing } from "./standalone-party-healing.js";

export const THIRD_JOB_HP_MULTIPLIER = 1.2;
export const THIRD_JOB_ATTRIBUTE_ATTACK_MULTIPLIER = 1.1;

export const THIRD_JOBS = Object.freeze({
  lord_knight: { id: "rune_knight", advanced: "lord_knight", job: "knight", en: "Rune Knight", zh: "盧恩騎士" },
  paladin: { id: "royal_guard", advanced: "paladin", job: "crusader", en: "Royal Guard", zh: "皇家禁衛隊" },
  high_wizard: { id: "warlock", advanced: "high_wizard", job: "wizard", en: "Warlock", zh: "咒術士" },
  professor: { id: "sorcerer", advanced: "professor", job: "sage", en: "Sorcerer", zh: "元素使" },
  sniper: { id: "ranger", advanced: "sniper", job: "hunter", en: "Ranger", zh: "遊俠" },
  clown: { id: "minstrel", advanced: "clown", job: "bard", en: "Minstrel", zh: "宮廷樂師" },
  gypsy: { id: "wanderer", advanced: "gypsy", job: "bard", en: "Wanderer", zh: "浪姬舞者" },
  high_priest: { id: "arch_bishop", advanced: "high_priest", job: "priest", en: "Arch Bishop", zh: "大主教" },
  champion: { id: "sura", advanced: "champion", job: "monk", en: "Sura", zh: "修羅" },
  assassin_cross: { id: "guillotine_cross", advanced: "assassin_cross", job: "assassin", en: "Guillotine Cross", zh: "十字斬首者" },
  stalker: { id: "shadow_chaser", advanced: "stalker", job: "rogue", en: "Shadow Chaser", zh: "魅影追蹤者" },
  whitesmith: { id: "mechanic", advanced: "whitesmith", job: "blacksmith", en: "Mechanic", zh: "機械工匠" },
  creator: { id: "genetic", advanced: "creator", job: "alchemist", en: "Genetic", zh: "基因學者" },
});

export function thirdJobFor(character) {
  if (!character || !hasGlastAdvancement(character)) return null;
  return THIRD_JOBS[character.advancedJob] ?? null;
}
export function hasThirdJob(character) {
  const next = thirdJobFor(character);
  return !!next && character.thirdJob === next.id;
}
// Third-job story requirements (LO server): advanced job + Job Lv 50 +
// clear Chapter 3 Sphinx and Orc Dungeon to unlock the third-job story
// stage (third_story, modelled on the 2nd-job castle stage); clearing that
// stage grants the third job in its ending.
export function thirdJobRequirements(character) {
  const mvps = character?.mvpsDefeated ?? [];
  const cleared = character?.stagesCleared ?? [];
  return {
    advanced: !!thirdJobFor(character),
    jobLevel: !!character?.thirdJob || (character?.jobLevel ?? 0) >= 50,
    sphinx: mvps.includes("pharaoh") || cleared.includes("sphinx"),
    orcDungeon: mvps.includes("orc_dungeon_lord") || cleared.includes("orc_dungeon"),
    story: cleared.includes("third_story"),
  };
}
export function canThirdJob(character) {
  if (!character || character.thirdJob) return false;
  const req = thirdJobRequirements(character);
  return req.advanced && req.jobLevel && req.sphinx && req.orcDungeon && req.story;
}

const SKILLS = [
  { id: "third_ignition_break", job: "rune_knight", source: "RK_IGNITIONBREAK", icon: "rk_ignitionbreak", name: ["Ignition Break", "點火爆破"], description: ["Ignition Break — see Traditional Chinese description.", "以自身為中心引爆火焰，擊退周圍敵人。"], type: "aoe", tags: ["aura", "area", "melee", "physical", "fire"], range: 200, radius: 130, self: true, damage: 78, cooldown: 10, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_giant_growth", job: "rune_knight", source: "RK_GIANTGROWTH", icon: "rk_giantgrowth", name: ["Giant Growth", "巨人成長符文"], description: ["Giant Growth — see Traditional Chinese description.", "短時間提升傷害並減少所受傷害。"], type: "buff", tags: ["buff", "physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 24, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_dragon_breath", job: "rune_knight", source: "RK_DRAGONBREATH", icon: "rk_dragonbreath", name: ["Dragon Breath", "龍息"], description: ["Dragon Breath — see Traditional Chinese description.", "朝敵群噴出扇形火焰，血量越滿威力越強。"], type: "aoe", tags: ["ground", "area", "melee", "physical", "fire"], range: 300, length: 560, width: 100, damage: 95, cooldown: 9, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, line }) { line(point, {}); } },
  { id: "third_dragon_howling", job: "rune_knight", source: "RK_DRAGONHOWLING", icon: "rk_dragonhowling", name: ["Dragon Howling", "龍之咆哮"], description: ["Dragon Howling — see Traditional Chinese description.", "咆哮震退周圍敵人並使其僵住、攻擊變弱。"], type: "control", tags: ["aura", "area", "melee", "physical", "neutral"], range: 300, radius: 130, ground: true, damage: 10, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_hundred_spears", job: "rune_knight", source: "RK_HUNDREDSPEAR", icon: "rk_hundredspear", name: ["Hundred Spear", "百槍刺"], description: ["Hundred Spear — see Traditional Chinese description.", "對最強敵人連刺五槍並波及鄰近敵人。"], type: "single", tags: ["melee", "single", "burst", "physical", "neutral"], range: 300, damage: 76, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_wind_cutter", job: "rune_knight", source: "RK_WINDCUTTER", icon: "rk_windcutter", name: ["Wind Cutter", "風之刃"], description: ["Wind Cutter — see Traditional Chinese description.", "揮出風刃旋轉一圈，砍中身邊敵人。"], type: "aoe", tags: ["aura", "area", "melee", "physical", "wind"], range: 200, radius: 130, self: true, damage: 32, cooldown: 4, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_cannon_spear", job: "royal_guard", source: "LG_CANNONSPEAR", icon: "lg_cannonspear", name: ["Cannon Spear", "加農矛"], description: ["Cannon Spear — see Traditional Chinese description.", "擲出巨大光槍貫穿整排敵人。"], type: "projectile", tags: ["melee", "projectile", "pierce", "physical", "neutral"], range: 300, length: 560, width: 100, damage: 66, cooldown: 6, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, line }) { line(point, {}); } },
  { id: "third_inspiration", job: "royal_guard", source: "LG_INSPIRATION", icon: "lg_inspiration", name: ["Inspiration", "激勵"], description: ["Inspiration — see Traditional Chinese description.", "消耗少量生命，短時間提升傷害與急速。"], type: "buff", tags: ["buff", "physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 30, color: 0xffe9a8, sound: "ef_blessing",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_shield_press", job: "royal_guard", source: "LG_SHIELDPRESS", icon: "lg_shieldpress", name: ["Shield Press", "盾壓"], description: ["Shield Press — see Traditional Chinese description.", "以盾牌重擊最強敵人並暈眩。"], type: "single", tags: ["melee", "single", "physical", "neutral"], range: 300, damage: 483, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_prestige", job: "royal_guard", source: "LG_PRESTIGE", icon: "lg_prestige", name: ["Prestige", "威望"], description: ["Prestige — see Traditional Chinese description.", "短時間減少所受傷害並提升護甲。"], type: "buff", tags: ["buff", "physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 22, color: 0xffe9a8, sound: "ef_blessing",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_earth_drive", job: "royal_guard", source: "LG_EARTHDRIVE", icon: "lg_earthdrive", name: ["Earth Drive", "大地衝擊"], description: ["Earth Drive — see Traditional Chinese description.", "震地三次，傷害並震退周圍敵人。"], type: "aoe", tags: ["aura", "area", "melee", "physical", "earth"], range: 200, radius: 130, self: true, damage: 26, cooldown: 10, color: 0xd8b36a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_ray_of_genesis", job: "royal_guard", source: "LG_RAYOFGENESIS", icon: "lg_rayofgenesis", name: ["Genesis Ray", "創世之光"], description: ["Genesis Ray — see Traditional Chinese description.", "聖光連續落下打擊敵群，對不死系更強。"], type: "aoe", tags: ["ground", "area", "melee", "physical", "holy"], range: 300, radius: 130, damage: 21, cooldown: 12, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_comet", job: "warlock", source: "WL_COMET", icon: "wl_comet", name: ["Comet Fall", "彗星術"], description: ["Comet Fall — see Traditional Chinese description.", "巨大彗星砸向敵群，造成大範圍傷害並擊飛。"], type: "aoe", tags: ["ground", "area", "magic", "neutral"], range: 420, radius: 130, damage: 391, cooldown: 30, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_crimson_rock", job: "warlock", source: "WL_CRIMSONROCK", icon: "wl_crimsonrock", name: ["Crimson Rock", "赤紅岩石"], description: ["Crimson Rock — see Traditional Chinese description.", "燃燒巨岩砸向敵群，擊退並可能暈眩。"], type: "aoe", tags: ["ranged_strike", "area", "magic", "fire"], range: 420, radius: 130, damage: 205, cooldown: 9, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_summon_spheres", job: "warlock", source: "WL_SUMMONSPHERE", icon: "wl_summonfb", name: ["Elemental Spheres", "元素法球"], description: ["Elemental Spheres — see Traditional Chinese description.", "召喚元素法球環繞自身，碰觸敵人爆裂。"], type: "orbit", tags: ["orbit", "magic", "neutral"], range: 200, radius: 130, self: true, damage: 46, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_tetra_vortex", job: "warlock", source: "WL_TETRAVORTEX", icon: "wl_tetravortex", name: ["Tetra Vortex", "四重漩渦"], description: ["Tetra Vortex — see Traditional Chinese description.", "四元素依序轟擊最強敵人並波及周圍。"], type: "single", tags: ["ranged_strike", "single", "burst", "magic", "neutral"], range: 420, damage: 51, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_jack_frost", job: "warlock", source: "WL_JACKFROST", icon: "wl_jackfrost", name: ["Jack Frost", "傑克冰霜"], description: ["Jack Frost — see Traditional Chinese description.", "冰霜連續打擊敵群，對冰凍敵人傷害加倍。"], type: "aoe", tags: ["ground", "area", "magic", "water"], range: 420, radius: 130, damage: 43, cooldown: 9, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_frost_misty", job: "warlock", source: "WL_FROSTMISTY", icon: "wl_frostmisty", name: ["Frost Misty", "冰霜之霧"], description: ["Frost Misty — see Traditional Chinese description.", "冰霧凍結並削弱敵群。"], type: "control", tags: ["ground", "area", "magic", "water"], range: 420, radius: 130, ground: true, damage: 34, cooldown: 14, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_elemental_spirit", job: "sorcerer", source: "SO_ELEMENTALSPIRIT", icon: "so_summon_agni", name: ["Elemental Spirit", "元素精靈"], description: ["Elemental Spirit — see Traditional Chinese description.", "召喚元素精靈跟隨攻擊敵人。"], type: "single", tags: ["single", "magic", "neutral"], range: 420, damage: 50, cooldown: 20, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_varetyr_spear", job: "sorcerer", source: "SO_VARETYRSPEAR", icon: "so_varetyr_spear", name: ["Varetyr Spear", "瓦雷特之矛"], description: ["Varetyr Spear — see Traditional Chinese description.", "三支雷矛落在敵群，可能暈眩。"], type: "aoe", tags: ["ground", "area", "magic", "wind"], range: 420, damage: 86, cooldown: 8, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_psychic_wave", job: "sorcerer", source: "SO_PSYCHICWAVE", icon: "so_psychic_wave", name: ["Psychic Wave", "念力波"], description: ["Psychic Wave — see Traditional Chinese description.", "念力波在敵群持續擴散脈衝。"], type: "aoe", tags: ["ground", "area", "persistent", "magic", "ghost"], range: 420, radius: 130, ground: true, damage: 14, cooldown: 12, color: 0xc9a8ff, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_vacuum_extreme", job: "sorcerer", source: "SO_VACUUMEXTREME", icon: "so_vacuum_extreme", name: ["Vacuum Extreme", "真空極限"], description: ["Vacuum Extreme — see Traditional Chinese description.", "真空吸聚並緩速敵群。"], type: "control", tags: ["ground", "area", "magic", "wind"], range: 420, radius: 130, ground: true, damage: 40, cooldown: 13, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_fire_walk", job: "sorcerer", source: "SO_FIREWALK", icon: "so_firewalk", name: ["Fire Walk", "火焰步道"], description: ["Fire Walk — see Traditional Chinese description.", "行走留下火焰，灼燒踩到的敵人。"], type: "zone", tags: ["ground", "area", "persistent", "magic", "fire"], range: 420, radius: 130, ground: true, damage: 38, cooldown: 10, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_diamond_dust", job: "sorcerer", source: "SO_DIAMONDDUST", icon: "so_diamonddust", name: ["Diamond Dust", "鑽石星塵"], description: ["Diamond Dust — see Traditional Chinese description.", "冰晶連續打擊敵群，可能冰凍。"], type: "aoe", tags: ["ground", "area", "magic", "water"], range: 420, radius: 130, ground: true, damage: 32, cooldown: 10, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_arrow_storm", job: "ranger", source: "RA_ARROWSTORM", icon: "ra_arrowstorm", name: ["Arrow Barrage", "萬箭齊發"], description: ["Arrow Barrage — see Traditional Chinese description.", "三波箭雨覆蓋敵群。"], type: "aoe", tags: ["ground", "area", "physical", "neutral"], range: 300, radius: 130, damage: 23, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_fear_breeze", job: "ranger", source: "RA_FEARBREEZE", icon: "ra_fearbreeze", name: ["Fear Breeze", "恐懼之風"], description: ["Fear Breeze — see Traditional Chinese description.", "短時間提升急速與暴擊。"], type: "buff", tags: ["buff", "physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 22, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_cluster_bomb", job: "ranger", source: "RA_CLUSTERBOMB", icon: "ra_clusterbomb", name: ["Cluster Bomb", "集束炸彈"], description: ["Cluster Bomb — see Traditional Chinese description.", "炸彈爆炸波及敵群並擊飛。"], type: "aoe", tags: ["ranged_strike", "area", "physical", "fire"], range: 300, radius: 130, damage: 92, cooldown: 10, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_electric_shocker", job: "ranger", source: "RA_ELECTRICSHOCKER", icon: "ra_electricshocker", name: ["Electric Shocker", "電擊陷阱"], description: ["Electric Shocker — see Traditional Chinese description.", "電擊陷阱暈眩敵群。"], type: "control", tags: ["ground", "area", "physical", "wind"], range: 300, radius: 130, ground: true, damage: 32, cooldown: 14, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_warg_strike", job: "ranger", source: "RA_WARGSTRIKE", icon: "ra_wugstrike", name: ["Warg Strike", "座狼突襲"], description: ["Warg Strike — see Traditional Chinese description.", "座狼撲咬最強敵人並波及周圍，可能暈眩。"], type: "single", tags: ["single", "physical", "neutral"], range: 300, damage: 140, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_aimed_bolt", job: "ranger", source: "RA_AIMEDBOLT", icon: "ra_aimedbolt", name: ["Aimed Bolt", "瞄準射擊"], description: ["Aimed Bolt — see Traditional Chinese description.", "重箭貫穿多名敵人，對暈眩敵人傷害加倍。"], type: "projectile", tags: ["projectile", "pierce", "physical", "neutral"], range: 300, damage: 184, cooldown: 6, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_severe_rainstorm", job: "minstrel", source: "WM_SEVERE_RAINSTORM", icon: "wm_severe_rainstorm", name: ["Severe Rainstorm", "嚴酷暴雨"], description: ["Severe Rainstorm — see Traditional Chinese description.", "箭雨十波落入敵群。"], type: "aoe", tags: ["ground", "area", "physical", "neutral"], range: 420, radius: 130, ground: true, damage: 49, cooldown: 9, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_windmill_rush", job: "minstrel", source: "WM_WINDMILLRUSH", icon: "mi_rush_windmill", name: ["Windmill Rush Song", "風車衝鋒之歌"], description: ["Windmill Rush Song — see Traditional Chinese description.", "短時間提升自身與隊友傷害與急速。"], type: "buff", tags: ["buff", "physical", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 24, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_great_echo", job: "minstrel", source: "WM_GREAT_ECHO", icon: "wm_great_echo", name: ["Great Echo", "大回聲"], description: ["Great Echo — see Traditional Chinese description.", "三道聲波擴散，敵人承受傷害增加。"], type: "aoe", tags: ["aura", "area", "physical", "neutral"], range: 200, radius: 130, self: true, damage: 11, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_frigg_song", job: "minstrel", source: "WM_FRIGGSONG", icon: "wm_frigg_song", name: ["Frigg's Song", "芙麗嘉之歌"], description: ["Frigg's Song — see Traditional Chinese description.", "回復生命並持續回血、減少所受傷害。"], type: "buff", tags: ["buff", "physical", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 26, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_reverberation", job: "minstrel", source: "WM_REVERBERATION", icon: "wm_reverberation", name: ["Reverberation", "回響"], description: ["Reverberation — see Traditional Chinese description.", "樂器連爆兩次聲波，可能暈眩。"], type: "aoe", tags: ["ground", "area", "physical", "neutral"], range: 420, radius: 130, ground: true, damage: 36, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_metallic_sound", job: "minstrel", source: "WM_METALLICSOUND", icon: "wm_metalicsound", name: ["Metallic Sound", "金屬之音"], description: ["Metallic Sound — see Traditional Chinese description.", "兩段金屬聲波重擊最強敵人，對暈眩敵人更強。"], type: "single", tags: ["ranged_strike", "single", "physical", "neutral"], range: 420, damage: 170, cooldown: 6, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_wa_severe_rainstorm", job: "wanderer", source: "WM_SEVERE_RAINSTORM", icon: "wm_severe_rainstorm", name: ["Severe Rainstorm", "嚴酷暴雨"], description: ["Severe Rainstorm — see Traditional Chinese description.", "箭雨十波落入敵群。"], type: "aoe", tags: ["ground", "area", "physical", "neutral"], range: 420, radius: 130, ground: true, damage: 49, cooldown: 9, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_wa_windmill_rush", job: "wanderer", source: "WM_WINDMILLRUSH", icon: "mi_rush_windmill", name: ["Windmill Rush Song", "風車衝鋒之歌"], description: ["Windmill Rush Song — see Traditional Chinese description.", "短時間提升自身與隊友傷害與急速。"], type: "buff", tags: ["buff", "physical", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 24, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_wa_great_echo", job: "wanderer", source: "WM_GREAT_ECHO", icon: "wm_great_echo", name: ["Great Echo", "大回聲"], description: ["Great Echo — see Traditional Chinese description.", "三道聲波擴散，敵人承受傷害增加。"], type: "aoe", tags: ["aura", "area", "physical", "neutral"], range: 200, radius: 130, self: true, damage: 11, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_wa_frigg_song", job: "wanderer", source: "WM_FRIGGSONG", icon: "wm_frigg_song", name: ["Frigg's Song", "芙麗嘉之歌"], description: ["Frigg's Song — see Traditional Chinese description.", "回復生命並持續回血、減少所受傷害。"], type: "buff", tags: ["buff", "physical", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 26, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_wa_reverberation", job: "wanderer", source: "WM_REVERBERATION", icon: "wm_reverberation", name: ["Reverberation", "回響"], description: ["Reverberation — see Traditional Chinese description.", "樂器連爆兩次聲波，可能暈眩。"], type: "aoe", tags: ["ground", "area", "physical", "neutral"], range: 420, radius: 130, ground: true, damage: 36, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_wa_metallic_sound", job: "wanderer", source: "WM_METALLICSOUND", icon: "wm_metalicsound", name: ["Metallic Sound", "金屬之音"], description: ["Metallic Sound — see Traditional Chinese description.", "兩段金屬聲波重擊最強敵人，對暈眩敵人更強。"], type: "single", tags: ["ranged_strike", "single", "physical", "neutral"], range: 420, damage: 170, cooldown: 6, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_adoramus", job: "arch_bishop", source: "AB_ADORAMUS", icon: "ab_adoramus", name: ["Adoramus", "讚頌"], description: ["Adoramus — see Traditional Chinese description.", "四道聖光落入敵群，致盲緩速，對不死系更強。"], type: "aoe", tags: ["ground", "area", "magic", "holy"], range: 420, radius: 130, damage: 74, cooldown: 9, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_lauda_ramus", job: "arch_bishop", source: "AB_LAUDARAMUS", icon: "ab_laudaramus", name: ["Lauda Ramus", "讚美詩"], description: ["Lauda Ramus — see Traditional Chinese description.", "短時間提升急速與暴擊，隊友也受益。"], type: "buff", tags: ["buff", "magic", "holy"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 24, color: 0xffe9a8, sound: "ef_blessing",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_judex", job: "arch_bishop", source: "AB_JUDEX", icon: "ab_judex", name: ["Judex Ray", "審判之光"], description: ["Judex Ray — see Traditional Chinese description.", "三道審判之光打擊最強敵人並波及周圍。"], type: "single", tags: ["ranged_strike", "single", "burst", "magic", "holy"], range: 420, damage: 75, cooldown: 6, color: 0xffe9a8, sound: "ef_blessing",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_oratio", job: "arch_bishop", source: "AB_ORATIO", icon: "ab_oratio", name: ["Holy Oratio", "神聖祈禱"], description: ["Holy Oratio — see Traditional Chinese description.", "祈禱使敵群承受傷害增加並緩速。"], type: "control", tags: ["ground", "area", "magic", "holy"], range: 420, radius: 130, ground: true, damage: 40, cooldown: 12, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_epiclesis", job: "arch_bishop", source: "AB_EPICLESIS", icon: "ab_epiclesis", name: ["Epiclesis Tree", "聖樹降臨"], description: ["Epiclesis Tree — see Traditional Chinese description.", "種下光之樹灼燒敵人並回復範圍內生命。"], type: "zone", tags: ["ground", "area", "persistent", "magic", "holy"], range: 420, radius: 130, ground: true, damage: 38, cooldown: 20, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_high_heal", job: "arch_bishop", source: "AB_HIGHNESSHEAL", icon: "ab_highnessheal", name: ["Highness Heal", "至高治癒"], description: ["Highness Heal — see Traditional Chinese description.", "強力治癒自身與隊友，聖光同時傷害身邊敵人。"], type: "aoe", tags: ["aura", "area", "magic", "holy"], range: 420, radius: 130, healing: true, self: true, allowWithoutEnemy: true, cooldown: 14, color: 0xffe9a8, sound: "ef_blessing",
    cast({ heal }) { heal(0.22); } },
  { id: "third_sky_net_blow", job: "sura", source: "SR_SKYNETBLOW", icon: "sr_skynetblow", name: ["Sky Net Blow", "天羅地網"], description: ["Sky Net Blow — see Traditional Chinese description.", "身邊連打三波拳擊。"], type: "aoe", tags: ["aura", "area", "melee", "physical", "neutral"], range: 200, radius: 130, self: true, damage: 27, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_raising_dragon", job: "sura", source: "SR_RAISINGDRAGON", icon: "sr_raisingdragon", name: ["Raising Dragon", "升龍"], description: ["Raising Dragon — see Traditional Chinese description.", "短時間提升急速與傷害。"], type: "buff", tags: ["buff", "physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 26, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_rampage_blaster", job: "sura", source: "SR_RAMPAGEBLASTER", icon: "sr_rampageblaster", name: ["Rampage Blaster", "狂暴爆破"], description: ["Rampage Blaster — see Traditional Chinese description.", "氣彈爆炸擊飛敵群。"], type: "aoe", tags: ["ranged_strike", "area", "melee", "physical", "neutral"], range: 300, radius: 130, damage: 103, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_howling_of_lion", job: "sura", source: "SR_HOWLINGOFLION", icon: "sr_howlingoflion", name: ["Howling of Lion", "獅子吼"], description: ["Howling of Lion — see Traditional Chinese description.", "獅吼暈眩並震退身邊敵人。"], type: "control", tags: ["aura", "area", "melee", "physical", "neutral"], range: 300, radius: 130, ground: true, damage: 45, cooldown: 15, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_tiger_cannon", job: "sura", source: "SR_TIGERCANNON", icon: "sr_tigercannon", name: ["Tiger Cannon", "虎砲"], description: ["Tiger Cannon — see Traditional Chinese description.", "消耗少量生命，對最強敵人打出毀滅一擊。"], type: "single", tags: ["melee", "single", "physical", "neutral"], range: 300, damage: 740, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_knuckle_arrow", job: "sura", source: "SR_KNUCKLEARROW", icon: "sr_knucklearrow", name: ["Knuckle Arrow", "拳之箭"], description: ["Knuckle Arrow — see Traditional Chinese description.", "氣拳貫穿敵人並大幅擊退。"], type: "projectile", tags: ["melee", "projectile", "pierce", "physical", "neutral"], range: 300, damage: 204, cooldown: 5, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_rolling_cutter", job: "guillotine_cross", source: "GC_ROLLINGCUTTER", icon: "gc_rollingcutter", name: ["Rolling Cutter", "迴旋斬"], description: ["Rolling Cutter — see Traditional Chinese description.", "迴旋揮砍身邊敵人並累積迴旋計數。"], type: "aoe", tags: ["melee", "aura", "area", "physical", "neutral"], range: 200, radius: 130, self: true, damage: 31, cooldown: 4, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_cross_ripper_slasher", job: "guillotine_cross", source: "GC_CROSSRIPPERSLASHER", icon: "gc_crossripperslasher", name: ["Cross Ripper Slasher", "十字撕裂斬"], description: ["Cross Ripper Slasher — see Traditional Chinese description.", "甩出多把刀刃，消耗迴旋計數加傷。"], type: "aoe", tags: ["melee", "ranged_strike", "area", "physical", "neutral"], range: 300, length: 560, width: 100, damage: 71, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, line }) { line(point, {}); } },
  { id: "third_cross_impact", job: "guillotine_cross", source: "GC_CROSSIMPACT", icon: "gc_crossimpact", name: ["Cross Impact", "十字衝擊"], description: ["Cross Impact — see Traditional Chinese description.", "對最強敵人瞬間砍出七道十字斬。"], type: "single", tags: ["melee", "single", "burst", "physical", "neutral"], range: 300, damage: 54, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_dark_claw", job: "guillotine_cross", source: "GC_DARKCLAW", icon: "gc_darkcrow", name: ["Dark Claw", "暗黑之爪"], description: ["Dark Claw — see Traditional Chinese description.", "暗黑之爪撕裂強敵，使其承受傷害增加。"], type: "control", tags: ["melee", "single", "physical", "neutral"], range: 300, damage: 32, cooldown: 5.23, color: 0x8a7fd8, sound: "ef_soulstrike",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_poison_smoke", job: "guillotine_cross", source: "GC_POISONSMOKE", icon: "gc_poisonsmoke", name: ["Poison Smoke", "毒霧"], description: ["Poison Smoke — see Traditional Chinese description.", "毒雲跟隨自身，持續毒傷雲中敵人。"], type: "zone", tags: ["melee", "ground", "area", "persistent", "physical", "neutral"], range: 300, radius: 130, ground: true, damage: 36, cooldown: 13, color: 0xa8e063, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.6 }); } },
  { id: "third_hallucination_walk", job: "guillotine_cross", source: "GC_HALLUCINATIONWALK", icon: "gc_hallucinationwalk", name: ["Hallucination Walk", "幻覺步"], description: ["Hallucination Walk — see Traditional Chinese description.", "短時間提升閃避、速度與暴擊。"], type: "buff", tags: ["buff", "physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 20, color: 0x8a7fd8, sound: "ef_soulstrike",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_triangle_shot", job: "shadow_chaser", source: "SC_TRIANGLESHOT", icon: "sc_triangleshot", name: ["Triangle Shot", "三角射擊"], description: ["Triangle Shot — see Traditional Chinese description.", "扇形射出三支箭，各貫穿一名敵人。"], type: "projectile", tags: ["melee", "projectile", "pierce", "physical", "neutral"], range: 300, damage: 146, cooldown: 5, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_masquerade", job: "shadow_chaser", source: "SC_MASQUERADE", icon: "sc_unlucky", name: ["Masquerade", "假面詛咒"], description: ["Masquerade — see Traditional Chinese description.", "強敵戴上詛咒假面，隨機削弱。"], type: "control", tags: ["single", "physical", "neutral"], range: 300, radius: 130, ground: true, damage: 40, cooldown: 11, color: 0x8a7fd8, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_fatal_menace", job: "shadow_chaser", source: "SC_FATALMENACE", icon: "sc_fatalmenace", name: ["Fatal Menace", "致命威脅"], description: ["Fatal Menace — see Traditional Chinese description.", "砍中身邊敵人後瞬移脫離。"], type: "aoe", tags: ["melee", "aura", "area", "physical", "neutral"], range: 300, radius: 130, damage: 110, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_feint_bomb", job: "shadow_chaser", source: "SC_FEINTBOMB", icon: "sc_feintbomb", name: ["Feint Bomb", "假爆彈"], description: ["Feint Bomb — see Traditional Chinese description.", "留下分身隱身，之後分身爆炸。"], type: "aoe", tags: ["melee", "ground", "area", "physical", "fire"], range: 300, radius: 130, damage: 100, cooldown: 12, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_reproduce", job: "shadow_chaser", source: "SC_REPRODUCE", icon: "sc_reproduce", name: ["Reproduce", "複製"], description: ["Reproduce — see Traditional Chinese description.", "隨機施放大魔法打擊敵群。"], type: "aoe", tags: ["melee", "ground", "area", "physical", "neutral"], range: 300, radius: 130, damage: 95, cooldown: 12, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_auto_shadow_spell", job: "shadow_chaser", source: "SC_AUTOSHADOWSPELL", icon: "sc_autoshadowspell", name: ["Auto Shadow Spell", "自動魅影念咒"], description: ["Auto Shadow Spell — see Traditional Chinese description.", "短時間技能命中可能追加元素箭。"], type: "buff", tags: ["buff", "physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 22, color: 0x8a7fd8, sound: "ef_soulstrike",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_arms_cannon", job: "mechanic", source: "NC_ARMSCANNON", icon: "nc_armscannon", name: ["Arm Cannon", "臂砲"], description: ["Arm Cannon — see Traditional Chinese description.", "臂砲大範圍爆炸打擊敵群。"], type: "aoe", tags: ["ranged_strike", "area", "melee", "physical", "neutral"], range: 300, radius: 130, damage: 81, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_cold_slower", job: "mechanic", source: "NC_COLDSLOWER", icon: "nc_coldslower", name: ["Cold Slower", "冷凍彈"], description: ["Cold Slower — see Traditional Chinese description.", "冷凍彈緩速並可能凍結敵群。"], type: "control", tags: ["ground", "area", "melee", "physical", "water"], range: 300, radius: 130, ground: true, damage: 30, cooldown: 13, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_flame_launcher", job: "mechanic", source: "NC_FLAMELAUNCHER", icon: "nc_flamelauncher", name: ["Flame Launcher", "火焰噴射器"], description: ["Flame Launcher — see Traditional Chinese description.", "直線連噴三段火焰。"], type: "aoe", tags: ["area", "melee", "physical", "fire"], range: 300, radius: 130, ground: true, damage: 38, cooldown: 8, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_neutral_barrier", job: "mechanic", source: "NC_NEUTRALBARRIER", icon: "nc_neutralbarrier", name: ["Neutral Barrier", "中立屏障"], description: ["Neutral Barrier — see Traditional Chinese description.", "短時間減少所受傷害並提升護甲與急速。"], type: "buff", tags: ["buff"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 24, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_silver_sniper", job: "mechanic", source: "NC_FAW_SILVERSNIPER", icon: "nc_silversniper", name: ["FAW Silver Sniper", "自走砲台：銀色狙擊手"], description: ["FAW Silver Sniper — see Traditional Chinese description.", "架設自走砲台持續射擊敵人。"], type: "single", tags: ["single", "melee", "physical", "neutral"], range: 300, damage: 48, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_vulcan_arm", job: "mechanic", source: "NC_VULCANARM", icon: "nc_vulcanarm", name: ["Vulcan Arm", "機關砲臂"], description: ["Vulcan Arm — see Traditional Chinese description.", "高速連射五發子彈。"], type: "projectile", tags: ["projectile", "single", "melee", "physical", "neutral"], range: 300, damage: 19, cooldown: 2.51, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_cart_cannon", job: "genetic", source: "GN_CARTCANNON", icon: "gn_cartcannon", name: ["Cart Cannon", "推車砲"], description: ["Cart Cannon — see Traditional Chinese description.", "推車砲彈落入敵群爆炸。"], type: "aoe", tags: ["ranged_strike", "area", "melee", "physical", "neutral"], range: 300, radius: 130, damage: 79, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_cart_tornado", job: "genetic", source: "GN_CARTTORNADO", icon: "gn_cart_tornado", name: ["Cart Tornado", "推車龍捲風"], description: ["Cart Tornado — see Traditional Chinese description.", "推車繞身旋轉三圈推開敵人。"], type: "aoe", tags: ["aura", "area", "melee", "physical", "neutral"], range: 200, radius: 130, self: true, damage: 17, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_hells_plant", job: "genetic", source: "GN_HELLS_PLANT", icon: "gn_hells_plant", name: ["Hell's Plant", "地獄之花"], description: ["Hell's Plant — see Traditional Chinese description.", "種下食人花持續咬擊靠近的敵人。"], type: "zone", tags: ["ground", "area", "persistent", "melee", "physical", "neutral"], range: 300, radius: 130, ground: true, damage: 38, cooldown: 18, color: 0xa8e063, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.6 }); } },
  { id: "third_mandragora_howl", job: "genetic", source: "GN_MANDRAGORAHOWL", icon: "gn_mandragora", name: ["Howling of Mandragora", "曼陀羅之嚎"], description: ["Howling of Mandragora — see Traditional Chinese description.", "曼陀羅尖叫暈眩並削弱周圍敵人。"], type: "control", tags: ["aura", "area", "melee", "physical", "neutral"], range: 300, radius: 130, ground: true, damage: 40, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_spore_explosion", job: "genetic", source: "GN_SPOREEXPLOSION", icon: "gn_spore_explosion", name: ["Spore Explosion", "孢子爆炸"], description: ["Spore Explosion — see Traditional Chinese description.", "孢子在強敵身上爆開波及周圍。"], type: "aoe", tags: ["ranged_strike", "area", "melee", "physical", "neutral"], range: 300, radius: 130, damage: 121, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_acid_demonstration", job: "genetic", source: "GN_ACIDDEMONSTRATION", icon: "cr_aciddemonstration", name: ["Acid Demonstration", "強酸火煙瓶"], description: ["Acid Demonstration — see Traditional Chinese description.", "連丟五瓶強酸火煙瓶並使目標承受傷害增加。"], type: "single", tags: ["single", "melee", "physical", "neutral"], range: 300, damage: 61, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
];

// Third-job specialization branches (LO server): like the second-job talent
// trees, each third job splits its six skills into three branches of two
// (allocation follows the reference skill-tree layout) and the player picks
// only ONE branch (character.thirdBranch: 0, 1 or 2). Only the chosen
// branch's skills enter the expedition card pool and only its mastery nodes
// can be invested. Resetting costs Kafra points, like spec reset.
export const THIRD_BRANCHES = Object.freeze({
  rune_knight: [
    { en: "Rune Mastery", zh: "盧恩精通", skills: ["third_ignition_break", "third_giant_growth"] },
    { en: "Dragon Rider", zh: "龍騎士", skills: ["third_dragon_breath", "third_dragon_howling"] },
    { en: "Rune Lancer", zh: "盧恩槍術", skills: ["third_hundred_spears", "third_wind_cutter"] },
  ],
  royal_guard: [
    { en: "Royal Vanguard", zh: "皇家先鋒", skills: ["third_cannon_spear", "third_inspiration"] },
    { en: "Royal Bulwark", zh: "皇家壁壘", skills: ["third_shield_press", "third_prestige"] },
    { en: "Genesis", zh: "創世之光", skills: ["third_earth_drive", "third_ray_of_genesis"] },
  ],
  warlock: [
    { en: "Comet Sky", zh: "彗星天際", skills: ["third_comet", "third_crimson_rock"] },
    { en: "Sphere Lore", zh: "元素球奧義", skills: ["third_summon_spheres", "third_tetra_vortex"] },
    { en: "Frozen Prison", zh: "冰封牢獄", skills: ["third_jack_frost", "third_frost_misty"] },
  ],
  sorcerer: [
    { en: "Spirit Pact", zh: "精靈契約", skills: ["third_elemental_spirit", "third_varetyr_spear"] },
    { en: "Psychic Vortex", zh: "精神漩渦", skills: ["third_psychic_wave", "third_vacuum_extreme"] },
    { en: "Fire and Ice", zh: "冰火之道", skills: ["third_fire_walk", "third_diamond_dust"] },
  ],
  ranger: [
    { en: "Gale of Arrows", zh: "箭矢狂風", skills: ["third_arrow_storm", "third_fear_breeze"] },
    { en: "Ranger Traps", zh: "遊俠陷阱", skills: ["third_cluster_bomb", "third_electric_shocker"] },
    { en: "Warg Hunt", zh: "狼群狩獵", skills: ["third_warg_strike", "third_aimed_bolt"] },
  ],
  minstrel: [
    { en: "Storm Concerto", zh: "暴風協奏", skills: ["third_severe_rainstorm", "third_windmill_rush"] },
    { en: "Echo Chorus", zh: "回音合唱", skills: ["third_great_echo", "third_frigg_song"] },
    { en: "Metal Strings", zh: "金屬弦音", skills: ["third_reverberation", "third_metallic_sound"] },
  ],
  wanderer: [
    { en: "Storm Concerto", zh: "暴風協奏", skills: ["third_wa_severe_rainstorm", "third_wa_windmill_rush"] },
    { en: "Echo Chorus", zh: "回音合唱", skills: ["third_wa_great_echo", "third_wa_frigg_song"] },
    { en: "Metal Strings", zh: "金屬弦音", skills: ["third_wa_reverberation", "third_wa_metallic_sound"] },
  ],
  arch_bishop: [
    { en: "Lauda Choir", zh: "讚美詩班", desc: ["Hymns and praise: holy light falls on the whole party.", "讚頌與讚美詩：聖光從天而降，詩歌鼓舞整個隊伍。"], skills: ["third_adoramus", "third_lauda_ramus"] },
    { en: "Tribunal", zh: "審判庭", desc: ["Judgement light and holy prayer: judge first, then punish.", "審判之光與神聖祈禱：先標記罪人，再審判他們。"], skills: ["third_judex", "third_oratio"] },
    { en: "Sacred Grove", zh: "聖樹之森", desc: ["The sacred tree descends with the strongest healing.", "聖樹降臨與至高治癒：光之樹與最強的治癒，讓所有人都站得住。"], skills: ["third_epiclesis", "third_high_heal"] },
  ],
  sura: [
    { en: "Net of Blows", zh: "連擊之網", skills: ["third_sky_net_blow", "third_raising_dragon"] },
    { en: "Lion Roar", zh: "獅子吼", skills: ["third_rampage_blaster", "third_howling_of_lion"] },
    { en: "Tiger Fist", zh: "猛虎拳", skills: ["third_tiger_cannon", "third_knuckle_arrow"] },
  ],
  guillotine_cross: [
    { en: "Blade Cyclone", zh: "旋刃風暴", skills: ["third_rolling_cutter", "third_cross_ripper_slasher"] },
    { en: "Cross Execution", zh: "十字處刑", skills: ["third_cross_impact", "third_dark_claw"] },
    { en: "Toxic Phantom", zh: "劇毒幻影", skills: ["third_poison_smoke", "third_hallucination_walk"] },
  ],
  shadow_chaser: [
    { en: "Phantom Archery", zh: "幻影射術", skills: ["third_triangle_shot", "third_masquerade"] },
    { en: "Fatal Tricks", zh: "致命詭計", skills: ["third_fatal_menace", "third_feint_bomb"] },
    { en: "Plagiarist", zh: "模仿者", skills: ["third_reproduce", "third_auto_shadow_spell"] },
  ],
  mechanic: [
    { en: "Mado Artillery", zh: "魔導機甲砲術", skills: ["third_arms_cannon", "third_cold_slower"] },
    { en: "Mado Armor", zh: "魔導機甲裝甲", skills: ["third_flame_launcher", "third_neutral_barrier"] },
    { en: "Fixed Arms", zh: "固定武裝", skills: ["third_silver_sniper", "third_vulcan_arm"] },
  ],
  genetic: [
    { en: "Cart Remodeling", zh: "手推車改造", skills: ["third_cart_cannon", "third_cart_tornado"] },
    { en: "Mad Botany", zh: "瘋狂植物學", skills: ["third_hells_plant", "third_mandragora_howl"] },
    { en: "Biochemistry", zh: "生化研究", skills: ["third_spore_explosion", "third_acid_demonstration"] },
  ],
});
export function thirdBranchesFor(thirdJobId) {
  return THIRD_BRANCHES[thirdJobId] ?? [];
}
export function validThirdBranch(branch) {
  return branch === 0 || branch === 1 || branch === 2;
}
export function thirdBranchOf(character) {
  return hasThirdJob(character) && validThirdBranch(character.thirdBranch) ? character.thirdBranch : null;
}

const byId = new Map(SKILLS.map(skill => [skill.id, skill]));
for (const [job, branches] of Object.entries(THIRD_BRANCHES)) {
  branches.forEach((branch, branchIndex) => {
    branch.skills.forEach((id, row) => {
      const skill = byId.get(id);
      skill.thirdBranch = branchIndex;
      skill.branch = branchIndex;
      skill.row = row;
    });
  });
}
export const isThirdSkill = id => byId.has(id);
export function thirdSkillsFor(character) {
  const branch = thirdBranchOf(character);
  if (branch === null) return [];
  return SKILLS.filter(skill => skill.job === character.thirdJob && skill.thirdBranch === branch);
}
// Skill-card presentation (LO server): third-job skills are shown like a
// route skill list — job route, stage 3, six skills, each card carrying
// base cooldown, base damage, tags and its upgrade effect. All six are
// always previewable; branch choice only locks which two can be learned.
export const THIRD_SKILL_STAGE = 3;
export function thirdSkillUpgrade(skill) {
  if (skill.healing) return ["Healing +16% per level.", "每級治療 +16%。"];
  if (skill.type === "buff") return ["Duration and effect grow per level.", "每級持續時間與效果提升。"];
  return ["Damage +16% per level.", "每級傷害 +16%。"];
}
export function thirdSkillCards(thirdJobId) {
  const next = Object.values(THIRD_JOBS).find(entry => entry.id === thirdJobId);
  if (!next) return null;
  return {
    route: [next.job, next.advanced, next.id],
    stage: THIRD_SKILL_STAGE,
    job: next,
    branches: thirdBranchesFor(thirdJobId).map((branch, index) => ({
      ...branch, index,
      skills: branch.skills.map(id => byId.get(id)).map(skill => ({
        id: skill.id, icon: skill.icon, name: skill.name, description: skill.description,
        baseCooldown: skill.cooldown, baseDamage: skill.damage ?? null,
        tags: skill.tags, upgrade: thirdSkillUpgrade(skill), branch: index,
      })),
    })),
  };
}
export function thirdSkillsPreview(thirdJobId) {
  return SKILLS.filter(skill => skill.job === thirdJobId);
}
const talentId = skill => `${skill.id}.mastery`;

// Third-job branch talent tree (LO server), laid out like the second-job
// trees and the reference skill page: each branch column holds TWO active
// skills and each active skill heads its OWN sub-branch chain of 10 passive
// nodes underneath it (left chain = first skill, right chain = second
// skill, prerequisites only inside a chain), converging on one ultimate
// node at the bottom centre. 5-column grid so icons never overlap.
// p0-p20 keep their ids/maxRank/effects so existing saves keep their points.
// Branch total is 70 (2 skill masteries x5 + 60 passive ranks) = 3rd-job pool.
export const THIRD_PASSIVES = Object.freeze([
  { en: "Damage Mastery", zh: "傷害精通", iconSkill: 0, maxRank: 5, row: 1, col: 1.4, per: { dmg: 0.02 }, label: ["Branch skill damage +2% per level.", "支線技能傷害每級 +2%。"] },
  { en: "Haste Mastery", zh: "急速精通", iconSkill: 1, maxRank: 5, row: 1, col: 2.6, per: { cd: 0.02 }, label: ["Branch skill cooldown haste +2 per level.", "支線技能冷卻加速每級 +2。"] },
  { en: "Area Mastery", zh: "範圍精通", iconSkill: 0, maxRank: 5, row: 2, col: 0.4, req: 0, per: { area: 0.03 }, label: ["Branch skill area +3% per level.", "支線技能範圍每級 +3%。"] },
  { en: "Ultimate Mastery", zh: "終極精通", iconSkill: 0, maxRank: 1, row: 11, col: 2, req: 19, req2: 20, per: { dmg: 0.1, cd: 0.05 }, label: ["Branch skill damage +10%, cooldown haste +5.", "支線技能傷害 +10%，冷卻加速 +5。"] },
  { en: "Power Mastery", zh: "強擊精通", iconSkill: 0, maxRank: 3, row: 3, col: 1.4, req: 2, per: { dmg: 0.02 }, label: ["Branch skill damage +2% per level.", "支線技能傷害每級 +2%。"] },
  { en: "Gale Mastery", zh: "疾風精通", iconSkill: 1, maxRank: 3, row: 3, col: 2.6, req: 7, per: { cd: 0.02 }, label: ["Branch skill cooldown haste +2 per level.", "支線技能冷卻加速每級 +2。"] },
  { en: "Spread Mastery", zh: "擴散精通", iconSkill: 0, maxRank: 3, row: 4, col: 0.4, req: 4, per: { area: 0.03 }, label: ["Branch skill area +3% per level.", "支線技能範圍每級 +3%。"] },
  { en: "Endurance Mastery", zh: "持續精通", iconSkill: 1, maxRank: 5, row: 2, col: 3.6, req: 1, per: { duration: 0.03 }, label: ["Branch skill duration +3% per level.", "支線技能持續時間每級 +3%。"] },
  { en: "Destruction Mastery", zh: "破壞精通", iconSkill: 0, maxRank: 3, row: 5, col: 1.4, req: 6, per: { dmg: 0.03 }, label: ["Branch skill damage +3% per level.", "支線技能傷害每級 +3%。"] },
  { en: "Swift Mastery", zh: "迅捷精通", iconSkill: 1, maxRank: 3, row: 5, col: 2.6, req: 11, per: { cd: 0.03 }, label: ["Branch skill cooldown haste +3 per level.", "支線技能冷卻加速每級 +3。"] },
  { en: "Vast Mastery", zh: "廣域精通", iconSkill: 0, maxRank: 3, row: 6, col: 0.4, req: 8, per: { area: 0.04 }, label: ["Branch skill area +4% per level.", "支線技能範圍每級 +4%。"] },
  { en: "Eternal Mastery", zh: "永續精通", iconSkill: 1, maxRank: 2, row: 4, col: 3.6, req: 5, per: { duration: 0.04 }, label: ["Branch skill duration +4% per level.", "支線技能持續時間每級 +4%。"] },
  { en: "Annihilation Mastery", zh: "毀滅精通", iconSkill: 0, maxRank: 2, row: 7, col: 1.4, req: 10, per: { dmg: 0.03 }, label: ["Branch skill damage +3% per level.", "支線技能傷害每級 +3%。"] },
  { en: "Lightning Mastery", zh: "閃電精通", iconSkill: 1, maxRank: 2, row: 7, col: 2.6, req: 15, per: { cd: 0.03 }, label: ["Branch skill cooldown haste +3 per level.", "支線技能冷卻加速每級 +3。"] },
  { en: "Heaven Mastery", zh: "天地精通", iconSkill: 0, maxRank: 2, row: 8, col: 0.4, req: 12, per: { area: 0.04 }, label: ["Branch skill area +4% per level.", "支線技能範圍每級 +4%。"] },
  { en: "Undying Mastery", zh: "不滅精通", iconSkill: 1, maxRank: 2, row: 6, col: 3.6, req: 9, per: { duration: 0.04 }, label: ["Branch skill duration +4% per level.", "支線技能持續時間每級 +4%。"] },
  { en: "Final Power", zh: "終極傷害", iconSkill: 0, maxRank: 1, row: 9, col: 1.4, req: 14, per: { dmg: 0.05 }, label: ["Branch skill damage +5%.", "支線技能傷害 +5%。"] },
  { en: "Final Haste", zh: "終極急速", iconSkill: 1, maxRank: 1, row: 9, col: 2.6, req: 18, per: { cd: 0.05 }, label: ["Branch skill cooldown haste +5.", "支線技能冷卻加速 +5。"] },
  { en: "Lasting Mastery", zh: "延續精通", iconSkill: 1, maxRank: 3, row: 8, col: 3.6, req: 13, per: { duration: 0.04 }, label: ["Branch skill duration +4% per level.", "支線技能持續時間每級 +4%。"] },
  { en: "Ruin Mastery", zh: "破甲精通", iconSkill: 0, maxRank: 3, row: 10, col: 0.4, req: 16, per: { dmg: 0.03 }, label: ["Branch skill damage +3% per level.", "支線技能傷害每級 +3%。"] },
  { en: "Rapid Mastery", zh: "疾詠精通", iconSkill: 1, maxRank: 3, row: 10, col: 3.6, req: 17, per: { cd: 0.03 }, label: ["Branch skill cooldown haste +3 per level.", "支線技能冷卻加速每級 +3。"] },
]);
export const THIRD_PASSIVE_COUNT = THIRD_PASSIVES.length;
export function thirdPassiveId(thirdJobId, branch, index) {
  return `third_${thirdJobId}.b${branch}.p${index}`;
}
// Passive icons rotate through the job's six third-job skill icons (offset by
// branch/chain position) so neighbouring nodes never show the same picture,
// like the second-job trees where every node has its own icon.
export function thirdPassiveIcon(thirdJobId, branch, index) {
  const pool = thirdSkillsPreview(thirdJobId);
  if (!pool.length) return "";
  const passive = THIRD_PASSIVES[index];
  const start = branch * 2 + (passive?.iconSkill ?? 0);
  return pool[(start + (passive?.row ?? index)) % pool.length].icon;
}
export function thirdTalentIdsFor(character) {
  const branch = thirdBranchOf(character);
  const ids = thirdSkillsFor(character).map(talentId);
  if (branch !== null) for (let i = 0; i < THIRD_PASSIVES.length; i++) ids.push(thirdPassiveId(character.thirdJob, branch, i));
  return ids;
}

export function registerThirdJobTalents(registry, jobs, text) {
  for (const next of Object.values(THIRD_JOBS)) {
    const job = next.job;
    const column = Math.max(5, ...Object.values(registry).filter(t => t.job === job).map(t => Math.ceil(t.col) + 1));
    for (const skill of thirdSkillsPreview(next.id)) {
      const ward = skill.type === "buff";
      const id = talentId(skill);
      registry[id] = {
        id, job, advanced: true, third: true, thirdBranch: skill.thirdBranch, branch: skill.branch, row: skill.row, col: column,
        icon: skill.icon, maxRank: 5,
        get name() { return text(...skill.name); },
        mod: { skill: skill.id, per: ward ? { duration: 0.1, cd: 0.03 } : { dmg: 0.08, cd: 0.03 } },
        desc(rank) {
          const bonus = (ward ? 10 : 8) * rank;
          const skillName = text(...skill.name);
          return text(
            `${ward ? "Duration" : skill.healing ? "Healing power" : "Damage"} +${bonus}% and cooldown haste +${3 * rank} for ${skillName}.`,
            `「${skillName}」${ward ? "持續時間" : skill.healing ? "治療威力" : "傷害"} +${bonus}%，冷卻加速 +${3 * rank}。`,
          );
        },
      };
    }
    thirdBranchesFor(next.id).forEach((branch, branchIndex) => {
      const [first, second] = branch.skills;
      THIRD_PASSIVES.forEach((passive, index) => {
        const id = thirdPassiveId(next.id, branchIndex, index);
        registry[id] = {
          id, job, advanced: true, third: true, thirdBranch: branchIndex, branch: branchIndex, row: passive.row, col: column,
          ...(passive.req !== undefined ? { req: thirdPassiveId(next.id, branchIndex, passive.req) } : {}),
          ...(passive.req2 !== undefined ? { req2: thirdPassiveId(next.id, branchIndex, passive.req2) } : {}),
          icon: thirdPassiveIcon(next.id, branchIndex, index), maxRank: passive.maxRank,
          get name() { return text(branch.en + " · " + passive.en, branch.zh + "・" + passive.zh); },
          mod: index === 3 ? { skill: first, also: [second], per: passive.per } : { skill: passive.iconSkill ? second : first, per: passive.per },
          desc(rank) { const chain = byId.get(passive.iconSkill ? second : first); const chainName = text(...chain.name); return text(`${chainName} branch — ` + passive.label[0] + (rank ? ` (Lv ${rank})` : ""), `「${chainName}」分支 — ` + passive.label[1] + (rank ? `（目前 ${rank} 級）` : "")); },
        };
      });
    });
  }
}

function canHit(game, origin, enemy) {
  return !enemy.dead && !enemy.removed && enemy.hiddenUntil <= game.time &&
    (!game.walk || game.walk.lineClear(origin.x, origin.y, enemy.x, enemy.y));
}
function nearestVisible(game, range) {
  let nearest = null;
  let distance = range ** 2;
  const player = game.player;
  for (const enemy of game.enemiesInRadius(player.x, player.y, range)) {
    const squared = (enemy.x - player.x) ** 2 + (enemy.y - player.y) ** 2;
    if (squared >= distance || !canHit(game, player, enemy)) continue;
    nearest = enemy;
    distance = squared;
  }
  return nearest;
}

export function registerThirdJobSkills(registry, Weapon, { text, ring, decal, sound, random }) {
  class ThirdWeapon extends Weapon {
    constructor(skill) {
      super(skill.id);
      this.skill = skill;
      this.type = skill.type;
      this.tags = skill.tags;
      this.element = ["fire","water","wind","earth","holy","neutral","ghost","poison","dark","undead"].includes(skill.tags.at(-1)) ? skill.tags.at(-1) : "neutral";
      this.castTime = skill.castTime ?? 0;
      this.castKind = skill.radius ? "area" : "single";
      this.noRepeat = skill.healing || false;
      if (skill.damage) this.cfg = { dmg: level => skill.damage * (1 + 0.16 * (level - 1)) };
    }
    aspects() {
      if (this.type === "buff") return ["cd", "duration"];
      return this.skill.radius || this.skill.width ? ["dmg", "cd", "area"] : ["dmg", "cd"];
    }
    cooldown() { return this.skill.cooldown; }
    usesTargetCharge() { return this.type === "single"; }
    aim(game) {
      const { skill } = this;
      if (skill.healing) {
        const radius = skill.radius * game.stats.areaMult * (1 + this.mod(game).area);
        if (game.hp >= game.stats.maxHp * 0.8 && !hasInjuredPartyMate(game, radius)) return null;
      }
      const enemy = nearestVisible(game, skill.range);
      if (!enemy && !(skill.self && skill.allowWithoutEnemy)) return null;
      if (skill.self) return { kind: "self", r: skill.radius ?? 0 };
      if (skill.ground) return { kind: "ground", x: enemy.x, y: enemy.y, r: skill.radius };
      return { kind: "enemy", e: enemy, all: [enemy] };
    }
    fire(game, aim = null, visualOnly = false) {
      const { skill } = this;
      aim ??= visualOnly ? null : this.aim(game);
      if (!aim) return false;
      const enemy = aim.kind === "enemy" ? aim.e : null;
      if (!visualOnly && enemy && !canHit(game, game.player, enemy)) return false;
      const source = aim.kind === "ground" ? aim : enemy ?? game.player;
      const point = { x: source.x, y: source.y };
      const origin = { x: game.player.x, y: game.player.y };
      const mod = this.mod(game);
      const scale = game.stats.areaMult * (1 + mod.area);
      const radius = (skill.radius ?? 0) * scale;
      const damage = (this.cfg?.dmg(this.level) ?? 0) * (1 + mod.dmg);
      this.shot = aim;
      if (aim.kind !== "self") {
        game.player.facingX = point.x - origin.x;
        game.player.facingY = point.y - origin.y;
      }
      game.player.cast();
      sound(skill.sound);
      const show = (at, size) => { if (game.fxRoom()) ring(game, at, size, skill.color, 340); };
      const duration = (skill.duration ?? 0) * (1 + mod.duration);
      const buff = effects => {
        show(origin, 65);
        if (visualOnly) return;
        for (const [key, value] of Object.entries(effects)) game.addBuff(key, value, duration, this.id);
      };
      const heal = ratio => {
        show(origin, radius);
        if (visualOnly) return;
        const amount = skillHealing(game, game.stats.maxHp * ratio * Math.min(2, 1 + mod.dmg));
        game.healPlayer(amount);
        sharePartyHealingZone(game, this.id, origin.x, origin.y, radius, amount);
      };
      const hit = (target, ratio, status, from = origin) => {
        if (visualOnly || !target) return;
        if (canHit(game, from, target)) {
          game.damageEnemy(target, damage * ratio, { ...mod.hit, ...status, fromX: from.x, fromY: from.y });
        }
      };
      const repeat = (count, spacing, pulse, delay = 0) => {
        for (let index = 0; index < count; index++) {
          const time = index * spacing + delay;
          if (!time) pulse(index);
          else if (!visualOnly) game.schedule(time, () => { if (!game.player.dead) pulse(index); });
        }
      };
      const area = (at, ratio, status = {}, flash = true) => {
        if (flash) show(at, radius);
        if (visualOnly) return;
        for (const target of game.enemiesInRadius(at.x, at.y, radius)) {
          hit(target, ratio(target), typeof status === "function" ? status(target) : status, at);
        }
      };
      const field = (at, count, spacing, ratio, status = {}, delay = 0) => {
        const span = (count - 1) * spacing + delay + 0.35;
        decal(game, { kind: "circle", ...at, r: radius }, skill.color, span);
        if (!visualOnly) repeat(count, spacing, () => area(at, () => ratio, status, false), delay);
      };
      const line = (at, status) => {
        const dx = at.x - origin.x, dy = at.y - origin.y;
        const angle = dx || dy ? Math.atan2(dy, dx) : Math.atan2(game.player.facingY, game.player.facingX);
        const cos = Math.cos(angle), sin = Math.sin(angle);
        const { length } = skill, width = skill.width * scale;
        decal(game, { kind: "line", ...origin, ang: angle, len: length, w: width }, skill.color, 0.3);
        if (visualOnly) return;
        for (const target of game.enemiesInRadius(origin.x, origin.y, Math.hypot(length, width / 2))) {
          const x = target.x - origin.x, y = target.y - origin.y;
          const forward = x * cos + y * sin, side = Math.abs(y * cos - x * sin);
          if (forward >= 0 && forward <= length && side <= width / 2 + target.def.radius * 0.5) {
            hit(target, 1, status);
          }
        }
      };
      skill.cast({ game, id: this.id, duration, enemy, point, show, hit, repeat, area, field, line, buff, heal, random, visualOnly });
      return true;
    }
  }
  for (const skill of SKILLS) {
    registry[skill.id] = {
      id: skill.id, icon: skill.icon, kind: "weapon", type: skill.type, tags: skill.tags, maxLevel: 8,
      get name() { return text(...skill.name); },
      desc: () => text(...skill.description),
      details() {
        const kind = skill.healing ? text("Healing", "治療") : skill.type === "buff"
          ? text("Support", "輔助") : text("Third-job skill", "三轉技能");
        const facts = [kind];
        if (skill.damage) facts.push(text(`Base hit damage ${skill.damage}`, `單次基礎傷害 ${skill.damage}`));
        facts.push(text(`Base cooldown ${skill.cooldown} s`, `基礎冷卻 ${skill.cooldown} 秒`));
        return facts.join(" · ");
      },
      create: () => new ThirdWeapon(skill),
    };
  }
}

