// Third jobs (Chapter 3). Skills are adapted from the official RO third-job
// skill lists; gameplay stays Survivors. Bodies reuse the advanced second-job
// sprites until native third-job sprites are imported from client files.
import { glastAdvancement, hasGlastAdvancement } from "./standalone-glast-heim-story.js";
import { hasInjuredPartyMate, sharePartyHealingZone, skillHealing } from "./standalone-party-healing.js";

export const THIRD_JOB_HP_MULTIPLIER = 1.2;
export const THIRD_JOB_ATTRIBUTE_ATTACK_MULTIPLIER = 1.1;

export const THIRD_JOBS = Object.freeze({
  lord_knight: { id: "rune_knight", advanced: "lord_knight", job: "knight", en: "Rune Knight", zh: "盧恩騎士" },
  paladin: { id: "royal_guard", advanced: "paladin", job: "crusader", en: "Royal Guard", zh: "皇家衛士" },
  high_wizard: { id: "warlock", advanced: "high_wizard", job: "wizard", en: "Warlock", zh: "咒術士" },
  professor: { id: "sorcerer", advanced: "professor", job: "sage", en: "Sorcerer", zh: "元素使" },
  sniper: { id: "ranger", advanced: "sniper", job: "hunter", en: "Ranger", zh: "遊俠" },
  clown: { id: "minstrel", advanced: "clown", job: "bard", en: "Minstrel", zh: "宮廷樂師" },
  gypsy: { id: "wanderer", advanced: "gypsy", job: "bard", en: "Wanderer", zh: "漫遊舞者" },
  high_priest: { id: "arch_bishop", advanced: "high_priest", job: "priest", en: "Arch Bishop", zh: "大主教" },
  champion: { id: "sura", advanced: "champion", job: "monk", en: "Sura", zh: "修羅" },
  assassin_cross: { id: "guillotine_cross", advanced: "assassin_cross", job: "assassin", en: "Guillotine Cross", zh: "十字斬首者" },
  stalker: { id: "shadow_chaser", advanced: "stalker", job: "rogue", en: "Shadow Chaser", zh: "暗影追蹤者" },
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
    jobLevel: (character?.jobLevel ?? 0) >= 50,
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
  { id: "third_ignition_break", job: "rune_knight", source: "RK_IGNITIONBREAK", icon: "lk_parrying", name: ["Ignition Break", "點火爆破"], description: ["Unleash Ignition Break around you, hitting nearby enemies.", "在自身周圍施展「點火爆破」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "fire"], range: 200, radius: 130, self: true, damage: 105, cooldown: 10, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_giant_growth", job: "rune_knight", source: "RK_GIANTGROWTH", icon: "lk_berserk", name: ["Giant Growth", "巨人成長符文"], description: ["Empower yourself with Giant Growth: damage and haste up for a while.", "施展「巨人成長符文」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 24, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_dragon_breath", job: "rune_knight", source: "RK_DRAGONBREATH", icon: "lk_spiralpierce", name: ["Dragon Breath", "龍息"], description: ["Send Dragon Breath in a straight lane through enemies.", "朝目標方向施展「龍息」，傷害直線上的敵人。"], type: "aoe", tags: ["physical", "area", "fire"], range: 300, length: 560, width: 100, damage: 95, cooldown: 9, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, line }) { line(point, {}); } },
  { id: "third_dragon_howling", job: "rune_knight", source: "RK_DRAGONHOWLING", icon: "lk_tensionrelax", name: ["Dragon Howling", "龍之咆哮"], description: ["Leave a lingering Dragon Howling field that pulses four times.", "留下「龍之咆哮」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "neutral"], range: 300, radius: 130, ground: true, damage: 45, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_hundred_spears", job: "rune_knight", source: "RK_HUNDREDSPEAR", icon: "lk_aurablade", name: ["Hundred Spear", "百槍刺"], description: ["Strike one target three times with Hundred Spear.", "以「百槍刺」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 42, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_wind_cutter", job: "rune_knight", source: "RK_WINDCUTTER", icon: "lk_concentration", name: ["Wind Cutter", "風之刃"], description: ["Unleash Wind Cutter around you, hitting nearby enemies.", "在自身周圍施展「風之刃」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "wind"], range: 200, radius: 130, self: true, damage: 82, cooldown: 4, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_cannon_spear", job: "royal_guard", source: "LG_CANNONSPEAR", icon: "cr_defender", name: ["Cannon Spear", "加農矛"], description: ["Send Cannon Spear in a straight lane through enemies.", "朝目標方向施展「加農矛」，傷害直線上的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, length: 560, width: 100, damage: 92, cooldown: 6, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, line }) { line(point, {}); } },
  { id: "third_inspiration", job: "royal_guard", source: "LG_INSPIRATION", icon: "pa_gospel", name: ["Inspiration", "激勵"], description: ["Empower yourself with Inspiration: damage and haste up for a while.", "施展「激勵」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "holy"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 30, color: 0xffe9a8, sound: "ef_blessing",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_shield_press", job: "royal_guard", source: "LG_SHIELDPRESS", icon: "cr_reflectshield", name: ["Shield Press", "盾壓"], description: ["Strike one target hard with Shield Press.", "以「盾壓」重擊單一目標。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 160, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_prestige", job: "royal_guard", source: "LG_PRESTIGE", icon: "pa_sacrifice", name: ["Prestige", "威望"], description: ["Empower yourself with Prestige: damage and haste up for a while.", "施展「威望」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "holy"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 22, color: 0xffe9a8, sound: "ef_blessing",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_earth_drive", job: "royal_guard", source: "LG_EARTHDRIVE", icon: "pa_pressure", name: ["Earth Drive", "大地衝擊"], description: ["Unleash Earth Drive around you, hitting nearby enemies.", "在自身周圍施展「大地衝擊」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "earth"], range: 200, radius: 130, self: true, damage: 88, cooldown: 10, color: 0xd8b36a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_ray_of_genesis", job: "royal_guard", source: "LG_RAYOFGENESIS", icon: "pa_shieldchain", name: ["Genesis Ray", "創世之光"], description: ["Blast enemies in an area with Genesis Ray.", "以「創世之光」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "holy"], range: 300, radius: 130, damage: 105, cooldown: 12, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_comet", job: "warlock", source: "WL_COMET", icon: "hw_magiccrasher", name: ["Comet Fall", "彗星術"], description: ["Blast enemies in an area with Comet Fall.", "以「彗星術」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "neutral"], range: 420, radius: 130, damage: 170, cooldown: 30, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_crimson_rock", job: "warlock", source: "WL_CRIMSONROCK", icon: "hw_gravitation", name: ["Crimson Rock", "赤紅岩石"], description: ["Blast enemies in an area with Crimson Rock.", "以「赤紅岩石」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "fire"], range: 420, radius: 130, damage: 120, cooldown: 9, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_summon_spheres", job: "warlock", source: "WL_SUMMONSPHERE", icon: "hw_souldrain", name: ["Elemental Spheres", "元素法球"], description: ["Unleash Elemental Spheres around you, hitting nearby enemies.", "在自身周圍施展「元素法球」，傷害附近敵人。"], type: "aoe", tags: ["magic", "area", "neutral"], range: 200, radius: 130, self: true, damage: 85, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_tetra_vortex", job: "warlock", source: "WL_TETRAVORTEX", icon: "hw_magicpower", name: ["Tetra Vortex", "四重漩渦"], description: ["Strike one target three times with Tetra Vortex.", "以「四重漩渦」對目標連續攻擊三次。"], type: "single", tags: ["magic", "single", "neutral"], range: 420, damage: 55, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_jack_frost", job: "warlock", source: "WL_JACKFROST", icon: "hw_napalmvulcan", name: ["Jack Frost", "傑克冰霜"], description: ["Blast enemies in an area with Jack Frost.", "以「傑克冰霜」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "water"], range: 420, radius: 130, damage: 95, cooldown: 9, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_frost_misty", job: "warlock", source: "WL_FROSTMISTY", icon: "hw_ganbantein", name: ["Frost Misty", "冰霜之霧"], description: ["Leave a lingering Frost Misty field that pulses four times.", "留下「冰霜之霧」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "water"], range: 420, radius: 130, ground: true, damage: 34, cooldown: 14, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_elemental_spirit", job: "sorcerer", source: "SO_ELEMENTALSPIRIT", icon: "pf_memorize", name: ["Elemental Spirit", "元素精靈"], description: ["Strike one target three times with Elemental Spirit.", "以「元素精靈」對目標連續攻擊三次。"], type: "single", tags: ["magic", "single", "neutral"], range: 420, damage: 50, cooldown: 20, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_varetyr_spear", job: "sorcerer", source: "SO_VARETYRSPEAR", icon: "pf_mindbreaker", name: ["Varetyr Spear", "瓦雷特之矛"], description: ["Strike one target three times with Varetyr Spear.", "以「瓦雷特之矛」對目標連續攻擊三次。"], type: "single", tags: ["magic", "single", "wind"], range: 420, damage: 55, cooldown: 8, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_psychic_wave", job: "sorcerer", source: "SO_PSYCHICWAVE", icon: "pf_fogwall", name: ["Psychic Wave", "念力波"], description: ["Leave a lingering Psychic Wave field that pulses four times.", "留下「念力波」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "ghost"], range: 420, radius: 130, ground: true, damage: 38, cooldown: 12, color: 0xc9a8ff, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_vacuum_extreme", job: "sorcerer", source: "SO_VACUUMEXTREME", icon: "pf_spiderweb", name: ["Vacuum Extreme", "真空極限"], description: ["Leave a lingering Vacuum Extreme field that pulses four times.", "留下「真空極限」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "wind"], range: 420, radius: 130, ground: true, damage: 40, cooldown: 13, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_fire_walk", job: "sorcerer", source: "SO_FIREWALK", icon: "pf_soulburn", name: ["Fire Walk", "火焰步道"], description: ["Leave a lingering Fire Walk field that pulses four times.", "留下「火焰步道」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "fire"], range: 420, radius: 130, ground: true, damage: 38, cooldown: 10, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_diamond_dust", job: "sorcerer", source: "SO_DIAMONDDUST", icon: "pf_doublecasting", name: ["Diamond Dust", "鑽石星塵"], description: ["Leave a lingering Diamond Dust field that pulses four times.", "留下「鑽石星塵」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "water"], range: 420, radius: 130, ground: true, damage: 36, cooldown: 10, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_arrow_storm", job: "ranger", source: "RA_ARROWSTORM", icon: "sn_falconassault", name: ["Arrow Barrage", "萬箭齊發"], description: ["Blast enemies in an area with Arrow Barrage.", "以「萬箭齊發」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 100, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_fear_breeze", job: "ranger", source: "RA_FEARBREEZE", icon: "sn_sight", name: ["Fear Breeze", "恐懼之風"], description: ["Empower yourself with Fear Breeze: damage and haste up for a while.", "施展「恐懼之風」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "wind"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 22, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_cluster_bomb", job: "ranger", source: "RA_CLUSTERBOMB", icon: "ht_anklesnare", name: ["Cluster Bomb", "集束炸彈"], description: ["Blast enemies in an area with Cluster Bomb.", "以「集束炸彈」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "fire"], range: 300, radius: 130, damage: 100, cooldown: 10, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_electric_shocker", job: "ranger", source: "RA_ELECTRICSHOCKER", icon: "sn_sharpshooting", name: ["Electric Shocker", "電擊陷阱"], description: ["Leave a lingering Electric Shocker field that pulses four times.", "留下「電擊陷阱」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "wind"], range: 300, radius: 130, ground: true, damage: 32, cooldown: 14, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_warg_strike", job: "ranger", source: "RA_WARGSTRIKE", icon: "ht_freezingtrap", name: ["Warg Strike", "座狼突襲"], description: ["Strike one target hard with Warg Strike.", "以「座狼突襲」重擊單一目標。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 140, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_aimed_bolt", job: "ranger", source: "RA_AIMEDBOLT", icon: "sn_windwalk", name: ["Aimed Bolt", "瞄準射擊"], description: ["Strike one target hard with Aimed Bolt.", "以「瞄準射擊」重擊單一目標。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 165, cooldown: 6, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_severe_rainstorm", job: "minstrel", source: "WM_SEVERE_RAINSTORM", icon: "cg_moonlit", name: ["Severe Rainstorm", "嚴酷暴雨"], description: ["Leave a lingering Severe Rainstorm field that pulses four times.", "留下「嚴酷暴雨」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "water"], range: 420, radius: 130, ground: true, damage: 40, cooldown: 9, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_windmill_rush", job: "minstrel", source: "WM_WINDMILLRUSH", icon: "cg_hermode", name: ["Windmill Rush Song", "風車衝鋒之歌"], description: ["Empower yourself with Windmill Rush Song: damage and haste up for a while.", "施展「風車衝鋒之歌」，一段時間內傷害與加速提升。"], type: "buff", tags: ["magic", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 24, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_great_echo", job: "minstrel", source: "WM_GREAT_ECHO", icon: "ba_frostjoker", name: ["Great Echo", "大回聲"], description: ["Unleash Great Echo around you, hitting nearby enemies.", "在自身周圍施展「大回聲」，傷害附近敵人。"], type: "aoe", tags: ["magic", "area", "neutral"], range: 200, radius: 130, self: true, damage: 85, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_frigg_song", job: "minstrel", source: "WM_FRIGGSONG", icon: "cg_specialsinger", name: ["Frigg's Song", "芙麗嘉之歌"], description: ["Empower yourself with Frigg's Song: damage and haste up for a while.", "施展「芙麗嘉之歌」，一段時間內傷害與加速提升。"], type: "buff", tags: ["magic", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 26, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_reverberation", job: "minstrel", source: "WM_REVERBERATION", icon: "cg_tarotcard", name: ["Reverberation", "回響"], description: ["Leave a lingering Reverberation field that pulses four times.", "留下「回響」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "neutral"], range: 420, radius: 130, ground: true, damage: 36, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_metallic_sound", job: "minstrel", source: "WM_METALLICSOUND", icon: "cg_marionette", name: ["Metallic Sound", "金屬之音"], description: ["Strike one target hard with Metallic Sound.", "以「金屬之音」重擊單一目標。"], type: "single", tags: ["magic", "single", "neutral"], range: 420, damage: 160, cooldown: 6, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_wa_severe_rainstorm", job: "wanderer", source: "WM_SEVERE_RAINSTORM", icon: "cg_moonlit", name: ["Severe Rainstorm", "嚴酷暴雨"], description: ["Leave a lingering Severe Rainstorm field that pulses four times.", "留下「嚴酷暴雨」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "water"], range: 420, radius: 130, ground: true, damage: 40, cooldown: 9, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_wa_windmill_rush", job: "wanderer", source: "WM_WINDMILLRUSH", icon: "cg_hermode", name: ["Windmill Rush Song", "風車衝鋒之歌"], description: ["Empower yourself with Windmill Rush Song: damage and haste up for a while.", "施展「風車衝鋒之歌」，一段時間內傷害與加速提升。"], type: "buff", tags: ["magic", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 24, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_wa_great_echo", job: "wanderer", source: "WM_GREAT_ECHO", icon: "ba_frostjoker", name: ["Great Echo", "大回聲"], description: ["Unleash Great Echo around you, hitting nearby enemies.", "在自身周圍施展「大回聲」，傷害附近敵人。"], type: "aoe", tags: ["magic", "area", "neutral"], range: 200, radius: 130, self: true, damage: 85, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_wa_frigg_song", job: "wanderer", source: "WM_FRIGGSONG", icon: "cg_specialsinger", name: ["Frigg's Song", "芙麗嘉之歌"], description: ["Empower yourself with Frigg's Song: damage and haste up for a while.", "施展「芙麗嘉之歌」，一段時間內傷害與加速提升。"], type: "buff", tags: ["magic", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 26, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_wa_reverberation", job: "wanderer", source: "WM_REVERBERATION", icon: "cg_tarotcard", name: ["Reverberation", "回響"], description: ["Leave a lingering Reverberation field that pulses four times.", "留下「回響」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "neutral"], range: 420, radius: 130, ground: true, damage: 36, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_wa_metallic_sound", job: "wanderer", source: "WM_METALLICSOUND", icon: "dc_scream", name: ["Metallic Sound", "金屬之音"], description: ["Strike one target hard with Metallic Sound.", "以「金屬之音」重擊單一目標。"], type: "single", tags: ["magic", "single", "neutral"], range: 420, damage: 160, cooldown: 6, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_adoramus", job: "arch_bishop", source: "AB_ADORAMUS", icon: "hp_basilica", name: ["Adoramus", "讚頌"], description: ["Blast enemies in an area with Adoramus.", "以「讚頌」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "holy"], range: 420, radius: 130, damage: 110, cooldown: 9, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_lauda_ramus", job: "arch_bishop", source: "AB_LAUDARAMUS", icon: "hp_meditatio", name: ["Lauda Ramus", "讚美詩"], description: ["Empower yourself with Lauda Ramus: damage and haste up for a while.", "施展「讚美詩」，一段時間內傷害與加速提升。"], type: "buff", tags: ["magic", "holy"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 24, color: 0xffe9a8, sound: "ef_blessing",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_judex", job: "arch_bishop", source: "AB_JUDEX", icon: "hp_assumptio", name: ["Judex Ray", "審判之光"], description: ["Strike one target hard with Judex Ray.", "以「審判之光」重擊單一目標。"], type: "single", tags: ["magic", "single", "holy"], range: 420, damage: 120, cooldown: 6, color: 0xffe9a8, sound: "ef_blessing",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_oratio", job: "arch_bishop", source: "AB_ORATIO", icon: "hp_manarecharge", name: ["Holy Oratio", "神聖祈禱"], description: ["Leave a lingering Holy Oratio field that pulses four times.", "留下「神聖祈禱」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "holy"], range: 420, radius: 130, ground: true, damage: 40, cooldown: 12, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_epiclesis", job: "arch_bishop", source: "AB_EPICLESIS", icon: "pr_gloria", name: ["Epiclesis Tree", "聖樹降臨"], description: ["Leave a lingering Epiclesis Tree field that pulses four times.", "留下「聖樹降臨」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "holy"], range: 420, radius: 130, ground: true, damage: 38, cooldown: 20, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_high_heal", job: "arch_bishop", source: "AB_HIGHNESSHEAL", icon: "pr_lexaeterna", name: ["Highness Heal", "至高治癒"], description: ["Restore HP with Highness Heal and share healing with nearby party members.", "以「至高治癒」回復生命，並與附近隊友分享治療。"], type: "aoe", tags: ["magic", "holy"], range: 420, radius: 130, healing: true, self: true, allowWithoutEnemy: true, cooldown: 14, color: 0xffe9a8, sound: "ef_blessing",
    cast({ heal }) { heal(0.22); } },
  { id: "third_sky_net_blow", job: "sura", source: "SR_SKYNETBLOW", icon: "ch_tigerfist", name: ["Sky Net Blow", "天羅地網"], description: ["Unleash Sky Net Blow around you, hitting nearby enemies.", "在自身周圍施展「天羅地網」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 200, radius: 130, self: true, damage: 92, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_raising_dragon", job: "sura", source: "SR_RAISINGDRAGON", icon: "mo_steelbody", name: ["Raising Dragon", "升龍"], description: ["Empower yourself with Raising Dragon: damage and haste up for a while.", "施展「升龍」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 26, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_rampage_blaster", job: "sura", source: "SR_RAMPAGEBLASTER", icon: "ch_soulcollect", name: ["Rampage Blaster", "狂暴爆破"], description: ["Blast enemies in an area with Rampage Blaster.", "以「狂暴爆破」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 105, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_howling_of_lion", job: "sura", source: "SR_HOWLINGOFLION", icon: "ch_palmstrike", name: ["Howling of Lion", "獅子吼"], description: ["Leave a lingering Howling of Lion field that pulses four times.", "留下「獅子吼」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "neutral"], range: 300, radius: 130, ground: true, damage: 45, cooldown: 15, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_tiger_cannon", job: "sura", source: "SR_TIGERCANNON", icon: "mo_investigate", name: ["Tiger Cannon", "虎砲"], description: ["Strike one target hard with Tiger Cannon.", "以「虎砲」重擊單一目標。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 170, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_knuckle_arrow", job: "sura", source: "SR_KNUCKLEARROW", icon: "ch_chaincrush", name: ["Knuckle Arrow", "拳之箭"], description: ["Strike one target hard with Knuckle Arrow.", "以「拳之箭」重擊單一目標。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 150, cooldown: 5, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_rolling_cutter", job: "guillotine_cross", source: "GC_ROLLINGCUTTER", icon: "asc_katar", name: ["Rolling Cutter", "迴旋斬"], description: ["Unleash Rolling Cutter around you, hitting nearby enemies.", "在自身周圍施展「迴旋斬」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 200, radius: 130, self: true, damage: 82, cooldown: 4, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_cross_ripper_slasher", job: "guillotine_cross", source: "GC_CROSSRIPPERSLASHER", icon: "asc_edp", name: ["Cross Ripper Slasher", "十字撕裂斬"], description: ["Send Cross Ripper Slasher in a straight lane through enemies.", "朝目標方向施展「十字撕裂斬」，傷害直線上的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, length: 560, width: 100, damage: 115, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, line }) { line(point, {}); } },
  { id: "third_cross_impact", job: "guillotine_cross", source: "GC_CROSSIMPACT", icon: "asc_breaker", name: ["Cross Impact", "十字衝擊"], description: ["Strike one target three times with Cross Impact.", "以「十字衝擊」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 58, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_dark_claw", job: "guillotine_cross", source: "GC_DARKCLAW", icon: "asc_cdp", name: ["Dark Claw", "暗黑之爪"], description: ["Strike one target hard with Dark Claw.", "以「暗黑之爪」重擊單一目標。"], type: "single", tags: ["physical", "single", "shadow"], range: 300, damage: 110, cooldown: 5, color: 0x8a7fd8, sound: "ef_soulstrike",
    cast({ enemy, hit, show, point }) { show(point, 44); hit(enemy, 1); } },
  { id: "third_poison_smoke", job: "guillotine_cross", source: "GC_POISONSMOKE", icon: "as_poisonreact", name: ["Poison Smoke", "毒霧"], description: ["Leave a lingering Poison Smoke field that pulses four times.", "留下「毒霧」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "poison"], range: 300, radius: 130, ground: true, damage: 36, cooldown: 13, color: 0xa8e063, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.6 }); } },
  { id: "third_hallucination_walk", job: "guillotine_cross", source: "GC_HALLUCINATIONWALK", icon: "asc_meteorassault", name: ["Hallucination Walk", "幻覺步"], description: ["Empower yourself with Hallucination Walk: damage and haste up for a while.", "施展「幻覺步」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "shadow"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 20, color: 0x8a7fd8, sound: "ef_soulstrike",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_triangle_shot", job: "shadow_chaser", source: "SC_TRIANGLESHOT", icon: "rg_closeconfine", name: ["Triangle Shot", "三角射擊"], description: ["Strike one target three times with Triangle Shot.", "以「三角射擊」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 52, cooldown: 5, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_masquerade", job: "shadow_chaser", source: "SC_MASQUERADE", icon: "rg_striparmor", name: ["Masquerade", "假面詛咒"], description: ["Leave a lingering Masquerade field that pulses four times.", "留下「假面詛咒」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "shadow"], range: 300, radius: 130, ground: true, damage: 40, cooldown: 11, color: 0x8a7fd8, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_fatal_menace", job: "shadow_chaser", source: "SC_FATALMENACE", icon: "st_preserve", name: ["Fatal Menace", "致命威脅"], description: ["Blast enemies in an area with Fatal Menace.", "以「致命威脅」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 110, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_feint_bomb", job: "shadow_chaser", source: "SC_FEINTBOMB", icon: "st_fullstrip", name: ["Feint Bomb", "假爆彈"], description: ["Blast enemies in an area with Feint Bomb.", "以「假爆彈」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "fire"], range: 300, radius: 130, damage: 100, cooldown: 12, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_reproduce", job: "shadow_chaser", source: "SC_REPRODUCE", icon: "st_chasewalk", name: ["Reproduce", "複製"], description: ["Blast enemies in an area with Reproduce.", "以「複製」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 95, cooldown: 12, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_auto_shadow_spell", job: "shadow_chaser", source: "SC_AUTOSHADOWSPELL", icon: "st_rejectsword", name: ["Auto Shadow Spell", "自動魅影念咒"], description: ["Empower yourself with Auto Shadow Spell: damage and haste up for a while.", "施展「自動魅影念咒」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "shadow"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 22, color: 0x8a7fd8, sound: "ef_soulstrike",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_arms_cannon", job: "mechanic", source: "NC_ARMSCANNON", icon: "ws_carttermination", name: ["Arm Cannon", "臂砲"], description: ["Blast enemies in an area with Arm Cannon.", "以「臂砲」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 108, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_cold_slower", job: "mechanic", source: "NC_COLDSLOWER", icon: "ws_weaponrefine", name: ["Cold Slower", "冷凍彈"], description: ["Leave a lingering Cold Slower field that pulses four times.", "留下「冷凍彈」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "water"], range: 300, radius: 130, ground: true, damage: 30, cooldown: 13, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_flame_launcher", job: "mechanic", source: "NC_FLAMELAUNCHER", icon: "ws_meltdown", name: ["Flame Launcher", "火焰噴射器"], description: ["Leave a lingering Flame Launcher field that pulses four times.", "留下「火焰噴射器」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "fire"], range: 300, radius: 130, ground: true, damage: 38, cooldown: 8, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_neutral_barrier", job: "mechanic", source: "NC_NEUTRALBARRIER", icon: "ws_overthrustmax", name: ["Neutral Barrier", "中立屏障"], description: ["Empower yourself with Neutral Barrier: damage and haste up for a while.", "施展「中立屏障」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 24, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_silver_sniper", job: "mechanic", source: "NC_FAW_SILVERSNIPER", icon: "ws_cartboost", name: ["FAW Silver Sniper", "自走砲台：銀色狙擊手"], description: ["Strike one target three times with FAW Silver Sniper.", "以「自走砲台：銀色狙擊手」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 48, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_vulcan_arm", job: "mechanic", source: "NC_VULCANARM", icon: "bs_hammerfall", name: ["Vulcan Arm", "機關砲臂"], description: ["Strike one target three times with Vulcan Arm.", "以「機關砲臂」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 38, cooldown: 3, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_cart_cannon", job: "genetic", source: "GN_CARTCANNON", icon: "cr_aciddemonstration", name: ["Cart Cannon", "推車砲"], description: ["Blast enemies in an area with Cart Cannon.", "以「推車砲」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 105, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_cart_tornado", job: "genetic", source: "GN_CARTTORNADO", icon: "cr_fullprotection", name: ["Cart Tornado", "推車龍捲風"], description: ["Unleash Cart Tornado around you, hitting nearby enemies.", "在自身周圍施展「推車龍捲風」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 200, radius: 130, self: true, damage: 88, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_hells_plant", job: "genetic", source: "GN_HELLS_PLANT", icon: "cr_cultivation", name: ["Hell's Plant", "地獄之花"], description: ["Leave a lingering Hell's Plant field that pulses four times.", "留下「地獄之花」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "poison"], range: 300, radius: 130, ground: true, damage: 38, cooldown: 18, color: 0xa8e063, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.6 }); } },
  { id: "third_mandragora_howl", job: "genetic", source: "GN_MANDRAGORAHOWL", icon: "am_berserkpitcher", name: ["Howling of Mandragora", "曼陀羅之嚎"], description: ["Leave a lingering Howling of Mandragora field that pulses four times.", "留下「曼陀羅之嚎」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "neutral"], range: 300, radius: 130, ground: true, damage: 40, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_spore_explosion", job: "genetic", source: "GN_SPOREEXPLOSION", icon: "am_spheremine", name: ["Spore Explosion", "孢子爆炸"], description: ["Blast enemies in an area with Spore Explosion.", "以「孢子爆炸」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 120, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_acid_demonstration", job: "genetic", source: "GN_ACIDDEMONSTRATION", icon: "cr_slimpitcher", name: ["Acid Demonstration", "強酸火煙瓶"], description: ["Strike one target hard with Acid Demonstration.", "以「強酸火煙瓶」重擊單一目標。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 130, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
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
    { en: "Dragon Knight", zh: "龍騎士", skills: ["third_dragon_breath", "third_dragon_howling"] },
    { en: "Rune Spear", zh: "盧恩槍術", skills: ["third_hundred_spears", "third_wind_cutter"] },
  ],
  royal_guard: [
    { en: "Royal Vanguard", zh: "皇家先鋒", skills: ["third_cannon_spear", "third_inspiration"] },
    { en: "Royal Bulwark", zh: "皇家壁壘", skills: ["third_shield_press", "third_prestige"] },
    { en: "Genesis Light", zh: "創世之光", skills: ["third_earth_drive", "third_ray_of_genesis"] },
  ],
  warlock: [
    { en: "Comet Sky", zh: "彗星天際", skills: ["third_comet", "third_crimson_rock"] },
    { en: "Elemental Spheres", zh: "元素球奧義", skills: ["third_summon_spheres", "third_tetra_vortex"] },
    { en: "Frozen Prison", zh: "冰封牢獄", skills: ["third_jack_frost", "third_frost_misty"] },
  ],
  sorcerer: [
    { en: "Spirit Pact", zh: "精靈契約", skills: ["third_elemental_spirit", "third_varetyr_spear"] },
    { en: "Psychic Vortex", zh: "精神漩渦", skills: ["third_psychic_wave", "third_vacuum_extreme"] },
    { en: "Ice and Fire", zh: "冰火之道", skills: ["third_fire_walk", "third_diamond_dust"] },
  ],
  ranger: [
    { en: "Arrow Tempest", zh: "箭矢狂風", skills: ["third_arrow_storm", "third_fear_breeze"] },
    { en: "Ranger Traps", zh: "遊俠陷阱", skills: ["third_cluster_bomb", "third_electric_shocker"] },
    { en: "Warg Hunt", zh: "狼群狩獵", skills: ["third_warg_strike", "third_aimed_bolt"] },
  ],
  minstrel: [
    { en: "Storm Concerto", zh: "暴風協奏", skills: ["third_severe_rainstorm", "third_windmill_rush"] },
    { en: "Echo Chorus", zh: "回音合唱", skills: ["third_great_echo", "third_frigg_song"] },
    { en: "Metallic Strings", zh: "金屬弦音", skills: ["third_reverberation", "third_metallic_sound"] },
  ],
  wanderer: [
    { en: "Storm Concerto", zh: "暴風協奏", skills: ["third_wa_severe_rainstorm", "third_wa_windmill_rush"] },
    { en: "Echo Chorus", zh: "回音合唱", skills: ["third_wa_great_echo", "third_wa_frigg_song"] },
    { en: "Metallic Strings", zh: "金屬弦音", skills: ["third_wa_reverberation", "third_wa_metallic_sound"] },
  ],
  arch_bishop: [
    { en: "Hymn of Praise", zh: "讚頌聖歌", skills: ["third_adoramus", "third_lauda_ramus"] },
    { en: "Tribunal", zh: "審判庭", skills: ["third_judex", "third_oratio"] },
    { en: "Sacred Grove", zh: "神聖之林", skills: ["third_epiclesis", "third_high_heal"] },
  ],
  sura: [
    { en: "Net of Blows", zh: "連擊之網", skills: ["third_sky_net_blow", "third_raising_dragon"] },
    { en: "Lion's Roar", zh: "獅子吼", skills: ["third_rampage_blaster", "third_howling_of_lion"] },
    { en: "Tiger Fist", zh: "猛虎拳", skills: ["third_tiger_cannon", "third_knuckle_arrow"] },
  ],
  guillotine_cross: [
    { en: "Rolling Storm", zh: "旋刃風暴", skills: ["third_rolling_cutter", "third_cross_ripper_slasher"] },
    { en: "Cross Execution", zh: "十字處刑", skills: ["third_cross_impact", "third_dark_claw"] },
    { en: "Poison Phantom", zh: "劇毒幻影", skills: ["third_poison_smoke", "third_hallucination_walk"] },
  ],
  shadow_chaser: [
    { en: "Phantom Archery", zh: "幻影射術", skills: ["third_triangle_shot", "third_masquerade"] },
    { en: "Deadly Trickery", zh: "致命詭計", skills: ["third_fatal_menace", "third_feint_bomb"] },
    { en: "Imitator", zh: "模仿者", skills: ["third_reproduce", "third_auto_shadow_spell"] },
  ],
  mechanic: [
    { en: "Mado Cannon", zh: "魔導機甲砲術", skills: ["third_arms_cannon", "third_cold_slower"] },
    { en: "Mado Armor", zh: "魔導機甲裝甲", skills: ["third_flame_launcher", "third_neutral_barrier"] },
    { en: "Fixed Armaments", zh: "固定武裝", skills: ["third_silver_sniper", "third_vulcan_arm"] },
  ],
  genetic: [
    { en: "Cart Modification", zh: "手推車改造", skills: ["third_cart_cannon", "third_cart_tornado"] },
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
export function thirdTalentIdsFor(character) {
  return thirdSkillsFor(character).map(talentId);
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
      this.element = skill.tags.at(-1);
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

