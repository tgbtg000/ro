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
  { id: "third_dragon_breath", job: "rune_knight", source: "RK_DRAGONBREATH", icon: "lk_spiralpierce", name: ["Dragon Breath", "龍之吐息"], description: ["Send Dragon Breath in a straight lane through enemies.", "朝目標方向施展「龍之吐息」，傷害直線上的敵人。"], type: "aoe", tags: ["physical", "area", "fire"], range: 300, length: 560, width: 100, damage: 95, cooldown: 8, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, line }) { line(point, {}); } },
  { id: "third_hundred_spears", job: "rune_knight", source: "RK_HUNDREDSPEAR", icon: "lk_aurablade", name: ["Hundred Spears", "百矛穿刺"], description: ["Strike one target three times with Hundred Spears.", "以「百矛穿刺」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 42, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_wind_cutter", job: "rune_knight", source: "RK_WINDCUTTER", icon: "lk_concentration", name: ["Wind Cutter", "風刃"], description: ["Blast enemies in an area with Wind Cutter.", "以「風刃」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "wind"], range: 300, radius: 130, damage: 88, cooldown: 7, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_ignition_break", job: "rune_knight", source: "RK_IGNITIONBREAK", icon: "lk_parrying", name: ["Ignition Break", "引燃爆裂"], description: ["Unleash Ignition Break around you, hitting nearby enemies.", "在自身周圍施展「引燃爆裂」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "fire"], range: 200, radius: 130, self: true, damage: 105, cooldown: 9, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_crush_strike", job: "rune_knight", source: "RK_CRUSHSTRIKE", icon: "lk_berserk", name: ["Crush Strike", "粉碎打擊"], description: ["Strike one target three times with Crush Strike.", "以「粉碎打擊」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 150, cooldown: 11, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_enchant_blade", job: "rune_knight", source: "RK_ENCHANTBLADE", icon: "lk_tensionrelax", name: ["Enchant Blade", "附魔之刃"], description: ["Empower yourself with Enchant Blade: damage and haste up for a while.", "施展「附魔之刃」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_overbrand", job: "royal_guard", source: "LG_OVERBRAND", icon: "pa_sacrifice", name: ["Overbrand", "槍矛重擊"], description: ["Send Overbrand in a straight lane through enemies.", "朝目標方向施展「槍矛重擊」，傷害直線上的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, length: 560, width: 100, damage: 98, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, line }) { line(point, {}); } },
  { id: "third_cannon_spear", job: "royal_guard", source: "LG_CANNONSPEAR", icon: "cr_defender", name: ["Cannon Spear", "加農槍矛"], description: ["Blast enemies in an area with Cannon Spear.", "以「加農槍矛」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 92, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_earth_drive", job: "royal_guard", source: "LG_EARTHDRIVE", icon: "pa_pressure", name: ["Earth Drive", "大地驅動"], description: ["Unleash Earth Drive around you, hitting nearby enemies.", "在自身周圍施展「大地驅動」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "earth"], range: 200, radius: 130, self: true, damage: 90, cooldown: 9, color: 0xd8b36a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_shield_spell", job: "royal_guard", source: "LG_SHIELDSPELL", icon: "pa_gospel", name: ["Shield Spell", "盾牌咒文"], description: ["Empower yourself with Shield Spell: damage and haste up for a while.", "施展「盾牌咒文」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "holy"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xffe9a8, sound: "ef_blessing",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_ray_of_genesis", job: "royal_guard", source: "LG_RAYOFGENESIS", icon: "pa_shieldchain", name: ["Ray of Genesis", "創世紀之光"], description: ["Blast enemies in an area with Ray of Genesis.", "以「創世紀之光」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "holy"], range: 300, radius: 130, damage: 110, cooldown: 10, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_pinpoint_attack", job: "royal_guard", source: "LG_PINPOINTATTACK", icon: "cr_reflectshield", name: ["Pinpoint Attack", "精準打擊"], description: ["Strike one target three times with Pinpoint Attack.", "以「精準打擊」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 135, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_crimson_rock", job: "warlock", source: "WL_CRIMSONROCK", icon: "hw_gravitation", name: ["Crimson Rock", "緋紅之石"], description: ["Blast enemies in an area with Crimson Rock.", "以「緋紅之石」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "fire"], range: 420, radius: 130, damage: 115, cooldown: 9, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_chain_lightning", job: "warlock", source: "WL_CHAINLIGHTNING", icon: "hw_magicpower", name: ["Chain Lightning", "連鎖閃電"], description: ["Strike one target three times with Chain Lightning.", "以「連鎖閃電」對目標連續攻擊三次。"], type: "single", tags: ["magic", "single", "wind"], range: 420, damage: 48, cooldown: 8, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_frost_misty", job: "warlock", source: "WL_FROSTMISTY", icon: "hw_ganbantein", name: ["Frost Misty", "霜凍之霧"], description: ["Leave a lingering Frost Misty field that pulses four times.", "留下「霜凍之霧」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "water"], range: 420, radius: 130, ground: true, damage: 34, cooldown: 10, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_earth_strain", job: "warlock", source: "WL_EARTHSTRAIN", icon: "hw_napalmvulcan", name: ["Earth Strain", "大地之重"], description: ["Send Earth Strain in a straight lane through enemies.", "朝目標方向施展「大地之重」，傷害直線上的敵人。"], type: "aoe", tags: ["magic", "area", "earth"], range: 420, length: 560, width: 100, damage: 100, cooldown: 9, color: 0xd8b36a, sound: "hit_sword",
    cast({ point, line }) { line(point, {}); } },
  { id: "third_comet", job: "warlock", source: "WL_COMET", icon: "hw_magiccrasher", name: ["Comet", "彗星"], description: ["Blast enemies in an area with Comet.", "以「彗星」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "neutral"], range: 420, radius: 130, damage: 160, cooldown: 14, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_radius", job: "warlock", source: "WL_RADIUS", icon: "hw_souldrain", name: ["Radius", "魔力半徑"], description: ["Empower yourself with Radius: damage and haste up for a while.", "施展「魔力半徑」，一段時間內傷害與加速提升。"], type: "buff", tags: ["magic", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_psychic_wave", job: "sorcerer", source: "SO_PSYCHICWAVE", icon: "pf_fogwall", name: ["Psychic Wave", "念力波動"], description: ["Blast enemies in an area with Psychic Wave.", "以「念力波動」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "ghost"], range: 420, radius: 130, damage: 105, cooldown: 8, color: 0xc9a8ff, sound: "ef_soulstrike",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_diamond_dust", job: "sorcerer", source: "SO_DIAMONDDUST", icon: "pf_spiderweb", name: ["Diamond Dust", "鑽石星塵"], description: ["Leave a lingering Diamond Dust field that pulses four times.", "留下「鑽石星塵」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "water"], range: 420, radius: 130, ground: true, damage: 36, cooldown: 10, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_earth_grave", job: "sorcerer", source: "SO_EARTHGRAVE", icon: "pf_soulburn", name: ["Earth Grave", "大地之墓"], description: ["Leave a lingering Earth Grave field that pulses four times.", "留下「大地之墓」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "earth"], range: 420, radius: 130, ground: true, damage: 38, cooldown: 10, color: 0xd8b36a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.6 }); } },
  { id: "third_varetyr_spear", job: "sorcerer", source: "SO_VARETYRSPEAR", icon: "pf_mindbreaker", name: ["Varetyr Spear", "風暴之矛"], description: ["Strike one target three times with Varetyr Spear.", "以「風暴之矛」對目標連續攻擊三次。"], type: "single", tags: ["magic", "single", "wind"], range: 420, damage: 55, cooldown: 7, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_cloud_kill", job: "sorcerer", source: "SO_CLOUDKILL", icon: "pf_doublecasting", name: ["Cloud Kill", "毒雲術"], description: ["Leave a lingering Cloud Kill field that pulses four times.", "留下「毒雲術」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "poison"], range: 420, radius: 130, ground: true, damage: 40, cooldown: 11, color: 0xa8e063, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.5 }); } },
  { id: "third_striking", job: "sorcerer", source: "SO_STRIKING", icon: "pf_memorize", name: ["Striking", "武器附魔"], description: ["Empower yourself with Striking: damage and haste up for a while.", "施展「武器附魔」，一段時間內傷害與加速提升。"], type: "buff", tags: ["magic", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_arrow_storm", job: "ranger", source: "RA_ARROWSTORM", icon: "sn_falconassault", name: ["Arrow Storm", "箭雨"], description: ["Blast enemies in an area with Arrow Storm.", "以「箭雨」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 110, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_aimed_bolt", job: "ranger", source: "RA_AIMEDBOLT", icon: "sn_windwalk", name: ["Aimed Bolt", "瞄準射擊"], description: ["Strike one target three times with Aimed Bolt.", "以「瞄準射擊」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 145, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_cluster_bomb", job: "ranger", source: "RA_CLUSTERBOMB", icon: "ht_anklesnare", name: ["Cluster Bomb", "集束炸彈"], description: ["Blast enemies in an area with Cluster Bomb.", "以「集束炸彈」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "fire"], range: 300, radius: 130, damage: 95, cooldown: 9, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_firing_trap", job: "ranger", source: "RA_FIRINGTRAP", icon: "ht_freezingtrap", name: ["Firing Trap", "火焰陷阱"], description: ["Leave a lingering Firing Trap field that pulses four times.", "留下「火焰陷阱」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "fire"], range: 300, radius: 130, ground: true, damage: 36, cooldown: 10, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_electric_shocker", job: "ranger", source: "RA_ELECTRICSHOCKER", icon: "sn_sharpshooting", name: ["Electric Shocker", "電擊陷阱"], description: ["Leave a lingering Electric Shocker field that pulses four times.", "留下「電擊陷阱」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "wind"], range: 300, radius: 130, ground: true, damage: 32, cooldown: 10, color: 0xb8f0a0, sound: "ef_soulstrike",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.7 }); } },
  { id: "third_camouflage", job: "ranger", source: "RA_CAMOUFLAGE", icon: "sn_sight", name: ["Camouflage", "偽裝"], description: ["Empower yourself with Camouflage: damage and haste up for a while.", "施展「偽裝」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_metallic_sound", job: "minstrel", source: "WM_METALLICSOUND", icon: "cg_marionette", name: ["Metallic Sound", "金屬之音"], description: ["Blast enemies in an area with Metallic Sound.", "以「金屬之音」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "neutral"], range: 420, radius: 130, damage: 100, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_reverberation", job: "minstrel", source: "WM_REVERBERATION", icon: "ba_frostjoker", name: ["Reverberation", "迴響"], description: ["Leave a lingering Reverberation field that pulses four times.", "留下「迴響」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "neutral"], range: 420, radius: 130, ground: true, damage: 36, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_severe_rainstorm", job: "minstrel", source: "WM_SEVERE_RAINSTORM", icon: "cg_moonlit", name: ["Severe Rainstorm", "暴風雨"], description: ["Leave a lingering Severe Rainstorm field that pulses four times.", "留下「暴風雨」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "water"], range: 420, radius: 130, ground: true, damage: 40, cooldown: 11, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_gloomy_day", job: "minstrel", source: "WM_GLOOMYDAY", icon: "cg_hermode", name: ["Gloomy Day", "憂鬱之日"], description: ["Blast enemies in an area with Gloomy Day.", "以「憂鬱之日」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "neutral"], range: 420, radius: 130, damage: 85, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_song_of_mana", job: "minstrel", source: "WM_SONG_OF_MANA", icon: "cg_tarotcard", name: ["Song of Mana", "魔力之歌"], description: ["Empower yourself with Song of Mana: damage and haste up for a while.", "施展「魔力之歌」，一段時間內傷害與加速提升。"], type: "buff", tags: ["magic", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_dance_with_warg", job: "minstrel", source: "WM_DANCE_WITH_WARG", icon: "cg_specialsinger", name: ["Dance with Warg", "與狼共舞"], description: ["Empower yourself with Dance with Warg: damage and haste up for a while.", "施展「與狼共舞」，一段時間內傷害與加速提升。"], type: "buff", tags: ["magic", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_swing_dance", job: "wanderer", source: "WA_SWINGDANCE", icon: "cg_marionette", name: ["Swing Dance", "搖擺舞"], description: ["Empower yourself with Swing Dance: damage and haste up for a while.", "施展「搖擺舞」，一段時間內傷害與加速提升。"], type: "buff", tags: ["magic", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_wa_metallic_sound", job: "wanderer", source: "WM_METALLICSOUND", icon: "dc_scream", name: ["Metallic Sound", "金屬之音"], description: ["Blast enemies in an area with Metallic Sound.", "以「金屬之音」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "neutral"], range: 420, radius: 130, damage: 100, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_wa_reverberation", job: "wanderer", source: "WM_REVERBERATION", icon: "cg_moonlit", name: ["Reverberation", "迴響"], description: ["Leave a lingering Reverberation field that pulses four times.", "留下「迴響」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "neutral"], range: 420, radius: 130, ground: true, damage: 36, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_wa_severe_rainstorm", job: "wanderer", source: "WM_SEVERE_RAINSTORM", icon: "cg_hermode", name: ["Severe Rainstorm", "暴風雨"], description: ["Leave a lingering Severe Rainstorm field that pulses four times.", "留下「暴風雨」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "water"], range: 420, radius: 130, ground: true, damage: 40, cooldown: 11, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_wa_gloomy_day", job: "wanderer", source: "WM_GLOOMYDAY", icon: "cg_tarotcard", name: ["Gloomy Day", "憂鬱之日"], description: ["Blast enemies in an area with Gloomy Day.", "以「憂鬱之日」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "neutral"], range: 420, radius: 130, damage: 85, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_moonlight_serenade", job: "wanderer", source: "WA_MOONLIT", icon: "cg_specialsinger", name: ["Moonlight Serenade", "月光小夜曲"], description: ["Empower yourself with Moonlight Serenade: damage and haste up for a while.", "施展「月光小夜曲」，一段時間內傷害與加速提升。"], type: "buff", tags: ["magic", "neutral"], range: 420, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_judex", job: "arch_bishop", source: "AB_JUDEX", icon: "hp_assumptio", name: ["Judex", "羅盤攻擊"], description: ["Blast enemies in an area with Judex.", "以「羅盤攻擊」轟擊範圍內的敵人。"], type: "aoe", tags: ["magic", "area", "holy"], range: 420, radius: 130, damage: 95, cooldown: 7, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_adoramus", job: "arch_bishop", source: "AB_ADORAMUS", icon: "hp_basilica", name: ["Adoramus", "崇拜"], description: ["Strike one target three times with Adoramus.", "以「崇拜」對目標連續攻擊三次。"], type: "single", tags: ["magic", "single", "holy"], range: 420, damage: 60, cooldown: 7, color: 0xffe9a8, sound: "ef_blessing",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_renovatio", job: "arch_bishop", source: "AB_RENOVATIO", icon: "hp_meditatio", name: ["Renovatio", "再生"], description: ["Restore HP with Renovatio and share healing with nearby party members.", "以「再生」回復生命，並與附近隊友分享治療。"], type: "aoe", tags: ["magic", "holy"], range: 420, radius: 130, healing: true, self: true, allowWithoutEnemy: true, cooldown: 12, color: 0xffe9a8, sound: "ef_blessing",
    cast({ heal }) { heal(0.22); } },
  { id: "third_high_heal", job: "arch_bishop", source: "AB_HIGHNESSHEAL", icon: "pr_lexaeterna", name: ["Highness Heal", "高等治癒術"], description: ["Restore HP with Highness Heal and share healing with nearby party members.", "以「高等治癒術」回復生命，並與附近隊友分享治療。"], type: "aoe", tags: ["magic", "holy"], range: 420, radius: 130, healing: true, self: true, allowWithoutEnemy: true, cooldown: 10, color: 0xffe9a8, sound: "ef_blessing",
    cast({ heal }) { heal(0.22); } },
  { id: "third_benedictio", job: "arch_bishop", source: "AB_BENEDICTIO", icon: "hp_manarecharge", name: ["Benedictio", "聖之祈福"], description: ["Bless the ground around you with Benedictio, damaging nearby enemies.", "以「聖之祈福」祝福自身周圍的地面，傷害附近敵人。"], type: "aoe", tags: ["magic", "area", "aura", "holy"], range: 200, radius: 150, self: true, allowWithoutEnemy: true, damage: 110, cooldown: 8, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_epiclesis", job: "arch_bishop", source: "AB_EPICLESIS", icon: "pr_gloria", name: ["Epiclesis", "生命之樹"], description: ["Leave a lingering Epiclesis field that pulses four times.", "留下「生命之樹」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["magic", "area", "ground", "persistent", "holy"], range: 420, radius: 130, ground: true, damage: 38, cooldown: 12, color: 0xffe9a8, sound: "ef_blessing",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_gate_of_hell", job: "sura", source: "SR_GATEOFHELL", icon: "ch_chaincrush", name: ["Gate of Hell", "地獄之門"], description: ["Strike one target three times with Gate of Hell.", "以「地獄之門」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 165, cooldown: 12, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_tiger_cannon", job: "sura", source: "SR_TIGERCANNON", icon: "mo_investigate", name: ["Tiger Cannon", "虎砲"], description: ["Blast enemies in an area with Tiger Cannon.", "以「虎砲」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 105, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_sky_net_blow", job: "sura", source: "SR_SKYNETBLOW", icon: "ch_tigerfist", name: ["Sky Net Blow", "天羅地網"], description: ["Unleash Sky Net Blow around you, hitting nearby enemies.", "在自身周圍施展「天羅地網」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 200, radius: 130, self: true, damage: 92, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_earth_shaker", job: "sura", source: "SR_EARTHSHAKER", icon: "ch_palmstrike", name: ["Earth Shaker", "地動"], description: ["Unleash Earth Shaker around you, hitting nearby enemies.", "在自身周圍施展「地動」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "earth"], range: 200, radius: 130, self: true, damage: 88, cooldown: 9, color: 0xd8b36a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_rampage_blaster", job: "sura", source: "SR_RAMPAGEBLASTER", icon: "ch_soulcollect", name: ["Rampage Blaster", "爆裂連擊"], description: ["Blast enemies in an area with Rampage Blaster.", "以「爆裂連擊」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 98, cooldown: 9, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_gentle_touch", job: "sura", source: "SR_GENTLETOUCH", icon: "mo_steelbody", name: ["Gentle Touch", "柔勁"], description: ["Empower yourself with Gentle Touch: damage and haste up for a while.", "施展「柔勁」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_cross_impact", job: "guillotine_cross", source: "GC_CROSSIMPACT", icon: "asc_breaker", name: ["Cross Impact", "十字衝擊"], description: ["Strike one target three times with Cross Impact.", "以「十字衝擊」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 58, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_rolling_cutter", job: "guillotine_cross", source: "GC_ROLLINGCUTTER", icon: "asc_katar", name: ["Rolling Cutter", "迴旋切割"], description: ["Unleash Rolling Cutter around you, hitting nearby enemies.", "在自身周圍施展「迴旋切割」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 200, radius: 130, self: true, damage: 82, cooldown: 6, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_cross_ripper_slasher", job: "guillotine_cross", source: "GC_CROSSRIPPERSLASHER", icon: "asc_edp", name: ["Cross Ripper Slasher", "十字撕裂者"], description: ["Send Cross Ripper Slasher in a straight lane through enemies.", "朝目標方向施展「十字撕裂者」，傷害直線上的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, length: 560, width: 100, damage: 115, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, line }) { line(point, {}); } },
  { id: "third_dark_illusion", job: "guillotine_cross", source: "GC_DARKILLUSION", icon: "asc_cdp", name: ["Dark Illusion", "暗影幻象"], description: ["Strike one target three times with Dark Illusion.", "以「暗影幻象」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "shadow"], range: 300, damage: 140, cooldown: 10, color: 0x8a7fd8, sound: "ef_soulstrike",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_poisonous_weapon", job: "guillotine_cross", source: "GC_POISONINGWEAPON", icon: "asc_meteorassault", name: ["Poisoning Weapon", "毒性武器"], description: ["Empower yourself with Poisoning Weapon: damage and haste up for a while.", "施展「毒性武器」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "poison"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xa8e063, sound: "ef_soulstrike",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_venom_impress", job: "guillotine_cross", source: "GC_VENOMIMPRESS", icon: "as_poisonreact", name: ["Venom Impress", "毒液烙印"], description: ["Blast enemies in an area with Venom Impress.", "以「毒液烙印」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "poison"], range: 300, radius: 130, damage: 90, cooldown: 9, color: 0xa8e063, sound: "ef_soulstrike",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_fatal_menace", job: "shadow_chaser", source: "SC_FATALMENACE", icon: "st_preserve", name: ["Fatal Menace", "致命威脅"], description: ["Strike one target three times with Fatal Menace.", "以「致命威脅」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 145, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_triangle_shot", job: "shadow_chaser", source: "SC_TRIANGLESHOT", icon: "rg_closeconfine", name: ["Triangle Shot", "三角射擊"], description: ["Strike one target three times with Triangle Shot.", "以「三角射擊」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 52, cooldown: 7, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_feint_bomb", job: "shadow_chaser", source: "SC_FEINTBOMB", icon: "st_fullstrip", name: ["Feint Bomb", "佯攻炸彈"], description: ["Blast enemies in an area with Feint Bomb.", "以「佯攻炸彈」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "fire"], range: 300, radius: 130, damage: 95, cooldown: 9, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_bloody_lust", job: "shadow_chaser", source: "SC_BLOODYLUST", icon: "rg_striparmor", name: ["Bloody Lust", "血之渴望"], description: ["Empower yourself with Bloody Lust: damage and haste up for a while.", "施展「血之渴望」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_deadly_infection", job: "shadow_chaser", source: "SC_DEADLYINFECT", icon: "st_chasewalk", name: ["Deadly Infection", "致命感染"], description: ["Blast enemies in an area with Deadly Infection.", "以「致命感染」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "poison"], range: 300, radius: 130, damage: 88, cooldown: 9, color: 0xa8e063, sound: "ef_soulstrike",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_invisibility", job: "shadow_chaser", source: "SC_INVISIBILITY", icon: "st_rejectsword", name: ["Invisibility", "隱形"], description: ["Empower yourself with Invisibility: damage and haste up for a while.", "施展「隱形」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "shadow"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0x8a7fd8, sound: "ef_soulstrike",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_arms_cannon", job: "mechanic", source: "NC_ARMSCANNON", icon: "ws_carttermination", name: ["Arms Cannon", "武裝加農砲"], description: ["Blast enemies in an area with Arms Cannon.", "以「武裝加農砲」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 108, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_axe_tornado", job: "mechanic", source: "NC_AXETORNADO", icon: "ws_cartboost", name: ["Axe Tornado", "斧頭龍捲風"], description: ["Unleash Axe Tornado around you, hitting nearby enemies.", "在自身周圍施展「斧頭龍捲風」，傷害附近敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 200, radius: 130, self: true, damage: 90, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_power_swing", job: "mechanic", source: "NC_POWERSWING", icon: "bs_hammerfall", name: ["Power Swing", "強力揮擊"], description: ["Strike one target three times with Power Swing.", "以「強力揮擊」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "neutral"], range: 300, damage: 140, cooldown: 10, color: 0xf2d38a, sound: "hit_sword",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_flame_launcher", job: "mechanic", source: "NC_FLAMELAUNCHER", icon: "ws_meltdown", name: ["Flame Launcher", "火焰發射器"], description: ["Leave a lingering Flame Launcher field that pulses four times.", "留下「火焰發射器」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "fire"], range: 300, radius: 130, ground: true, damage: 38, cooldown: 10, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, field }) { field(point, 4, 0.6, 1, {}); } },
  { id: "third_cold_slower", job: "mechanic", source: "NC_COLDSLOWER", icon: "ws_weaponrefine", name: ["Cold Slower", "冷卻減速"], description: ["Leave a lingering Cold Slower field that pulses four times.", "留下「冷卻減速」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "water"], range: 300, radius: 130, ground: true, damage: 30, cooldown: 10, color: 0x6fc3ff, sound: "water_spray",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.9 }); } },
  { id: "third_acceleration", job: "mechanic", source: "NC_ACCELERATION", icon: "ws_overthrustmax", name: ["Acceleration", "加速"], description: ["Empower yourself with Acceleration: damage and haste up for a while.", "施展「加速」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
  { id: "third_cart_cannon", job: "genetic", source: "GN_CARTCANNON", icon: "cr_aciddemonstration", name: ["Cart Cannon", "手推車加農砲"], description: ["Blast enemies in an area with Cart Cannon.", "以「手推車加農砲」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "neutral"], range: 300, radius: 130, damage: 105, cooldown: 8, color: 0xf2d38a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_thorn_wall", job: "genetic", source: "GN_THORNS_TRAP", icon: "am_spheremine", name: ["Thorn Wall", "荊棘之牆"], description: ["Leave a lingering Thorn Wall field that pulses four times.", "留下「荊棘之牆」領域，每 0.6 秒造成一次傷害，共四次。"], type: "zone", tags: ["physical", "area", "ground", "persistent", "earth"], range: 300, radius: 130, ground: true, damage: 36, cooldown: 10, color: 0xd8b36a, sound: "hit_sword",
    cast({ point, field }) { field(point, 4, 0.6, 1, { slow: 0.6 }); } },
  { id: "third_hells_plant", job: "genetic", source: "GN_HELLS_PLANT", icon: "cr_cultivation", name: ["Hell's Plant", "地獄植物"], description: ["Strike one target three times with Hell's Plant.", "以「地獄植物」對目標連續攻擊三次。"], type: "single", tags: ["physical", "single", "poison"], range: 300, damage: 58, cooldown: 8, color: 0xa8e063, sound: "ef_soulstrike",
    cast({ enemy, hit, repeat, show, point }) { show(point, 36); repeat(3, 0.14, () => hit(enemy, 1)); } },
  { id: "third_crazy_weed", job: "genetic", source: "GN_CRAZYWEED", icon: "am_berserkpitcher", name: ["Crazy Weed", "瘋狂雜草"], description: ["Blast enemies in an area with Crazy Weed.", "以「瘋狂雜草」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "earth"], range: 300, radius: 130, damage: 92, cooldown: 9, color: 0xd8b36a, sound: "hit_sword",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_fire_expansion", job: "genetic", source: "GN_FIRE_EXPANSION", icon: "cr_slimpitcher", name: ["Fire Expansion", "火焰擴散"], description: ["Blast enemies in an area with Fire Expansion.", "以「火焰擴散」轟擊範圍內的敵人。"], type: "aoe", tags: ["physical", "area", "fire"], range: 300, radius: 130, damage: 100, cooldown: 9, color: 0xff8a4d, sound: "ef_firebolt",
    cast({ point, area }) { area(point, () => 1); } },
  { id: "third_cart_boost", job: "genetic", source: "GN_CARTBOOST", icon: "cr_fullprotection", name: ["Cart Boost", "手推車加速"], description: ["Empower yourself with Cart Boost: damage and haste up for a while.", "施展「手推車加速」，一段時間內傷害與加速提升。"], type: "buff", tags: ["physical", "neutral"], range: 300, self: true, allowWithoutEnemy: true, duration: 12, cooldown: 16, color: 0xf2d38a, sound: "hit_sword",
    cast({ buff }) { buff({ damage: 0.18, haste: 12 }); } },
];

// Third-job specialization branches (LO server): like the second-job talent
// trees, each third job splits its six skills into two branches of three and
// the player picks only ONE branch (character.thirdBranch: 0 or 1). Only the
// chosen branch's skills enter the expedition card pool and only its mastery
// nodes can be invested. Resetting costs Kafra points, like spec reset.
export const THIRD_BRANCHES = Object.freeze({
  rune_knight: [
    { en: "Dragon Charge", zh: "龍騎衝鋒", skills: ["third_dragon_breath", "third_hundred_spears", "third_crush_strike"] },
    { en: "Rune Blade", zh: "盧恩劍術", skills: ["third_wind_cutter", "third_ignition_break", "third_enchant_blade"] },
  ],
  royal_guard: [
    { en: "Holy Spear", zh: "聖槍突擊", skills: ["third_overbrand", "third_cannon_spear", "third_pinpoint_attack"] },
    { en: "Guardian Light", zh: "守護聖光", skills: ["third_earth_drive", "third_shield_spell", "third_ray_of_genesis"] },
  ],
  warlock: [
    { en: "Elemental Burst", zh: "元素爆發", skills: ["third_crimson_rock", "third_chain_lightning", "third_comet"] },
    { en: "Arcane Field", zh: "奧術領域", skills: ["third_frost_misty", "third_earth_strain", "third_radius"] },
  ],
  sorcerer: [
    { en: "Elemental Field", zh: "元素領域", skills: ["third_diamond_dust", "third_earth_grave", "third_cloud_kill"] },
    { en: "Psychic Enchant", zh: "念力附魔", skills: ["third_psychic_wave", "third_varetyr_spear", "third_striking"] },
  ],
  ranger: [
    { en: "Sniping", zh: "狙擊", skills: ["third_arrow_storm", "third_aimed_bolt", "third_camouflage"] },
    { en: "Traps", zh: "陷阱", skills: ["third_cluster_bomb", "third_firing_trap", "third_electric_shocker"] },
  ],
  minstrel: [
    { en: "Battle Performance", zh: "演奏攻擊", skills: ["third_metallic_sound", "third_reverberation", "third_severe_rainstorm"] },
    { en: "Support Songs", zh: "樂章支援", skills: ["third_gloomy_day", "third_song_of_mana", "third_dance_with_warg"] },
  ],
  wanderer: [
    { en: "Support Dance", zh: "舞蹈支援", skills: ["third_swing_dance", "third_wa_gloomy_day", "third_moonlight_serenade"] },
    { en: "Battle Performance", zh: "演奏攻擊", skills: ["third_wa_metallic_sound", "third_wa_reverberation", "third_wa_severe_rainstorm"] },
  ],
  arch_bishop: [
    { en: "Judgement", zh: "審判", skills: ["third_judex", "third_adoramus", "third_epiclesis"] },
    { en: "Mercy Healing", zh: "慈悲治療", skills: ["third_renovatio", "third_high_heal", "third_benedictio"] },
  ],
  sura: [
    { en: "Burst Combo", zh: "爆發連擊", skills: ["third_gate_of_hell", "third_tiger_cannon", "third_rampage_blaster"] },
    { en: "Ki Control", zh: "氣功控制", skills: ["third_sky_net_blow", "third_earth_shaker", "third_gentle_touch"] },
  ],
  guillotine_cross: [
    { en: "Execution", zh: "斬首", skills: ["third_cross_impact", "third_rolling_cutter", "third_cross_ripper_slasher"] },
    { en: "Shadow Poison", zh: "暗影毒術", skills: ["third_dark_illusion", "third_poisonous_weapon", "third_venom_impress"] },
  ],
  shadow_chaser: [
    { en: "Fatal Strike", zh: "致命突襲", skills: ["third_fatal_menace", "third_triangle_shot", "third_feint_bomb"] },
    { en: "Shadow Trickery", zh: "暗影詭計", skills: ["third_bloody_lust", "third_deadly_infection", "third_invisibility"] },
  ],
  mechanic: [
    { en: "Heavy Firepower", zh: "重裝火力", skills: ["third_arms_cannon", "third_power_swing", "third_flame_launcher"] },
    { en: "Mobile Axe", zh: "機動斧術", skills: ["third_axe_tornado", "third_cold_slower", "third_acceleration"] },
  ],
  genetic: [
    { en: "Cart Combat", zh: "手推車戰鬥", skills: ["third_cart_cannon", "third_fire_expansion", "third_cart_boost"] },
    { en: "Plants and Poison", zh: "植物毒藥", skills: ["third_thorn_wall", "third_hells_plant", "third_crazy_weed"] },
  ],
});
export function thirdBranchesFor(thirdJobId) {
  return THIRD_BRANCHES[thirdJobId] ?? [];
}
export function validThirdBranch(branch) {
  return branch === 0 || branch === 1;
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
// always previewable; branch choice only locks which three can be learned.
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

