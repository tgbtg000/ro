export const ORC_DUNGEON_ID = "orc_dungeon";
export const ORC_DUNGEON_NAME = "Mazmorra Orca";

// Chapter 3 stage 2 (after sphinx, tier 5, GS 640). Official RO monsters;
// Survivors gameplay unchanged. Variants borrow existing sprites (sprite field),
// terrain/BGM reuse goblin_pit/orc_village packs until native maps are imported.
export const ORC_DUNGEON_MONSTERS = [
  { id: "orc_dungeon_zombie", name: "Zombi Orco", sprite: "zombie", level: 76, hp: 4800, speed: 122, damage: 52, exp: 27, radius: 17, undead: true },
  { id: "orc_dungeon_skeleton", name: "Esqueleto Orco", sprite: "orc_skeleton", level: 77, hp: 4800, speed: 122, damage: 52, exp: 27, radius: 17, undead: true },
  { id: "orc_dungeon_zenorc", name: "Zenorc", sprite: "orc_warrior", level: 78, hp: 6600, speed: 100, damage: 56, exp: 30, radius: 20 },
  { id: "orc_dungeon_drainliar", name: "Drainliar", sprite: "drainliar", level: 79, hp: 3800, speed: 158, damage: 47, exp: 25, radius: 15 },
  { id: "orc_dungeon_steel_chonchon", name: "Chonchon de Acero", sprite: "chonchon", level: 80, hp: 3500, speed: 145, damage: 45, exp: 22, radius: 14 },
  { id: "orc_dungeon_lady", name: "Dama Orca", sprite: "orc_lady", level: 79, hp: 3808000, speed: 118, damage: 168, exp: 2128, radius: 32, scale: 1.5, boss: "mini" },
  { id: "orc_dungeon_hero", name: "Héroe Orco", sprite: "high_orc", level: 80, hp: 4368000, speed: 110, damage: 176, exp: 2408, radius: 34, scale: 1.6, boss: "mini" },
  { id: "orc_dungeon_lord", name: "Jefe Orco", sprite: "high_orc", level: 80, hp: 8512000, speed: 114, damage: 202, exp: 5824, radius: 44, scale: 1.45, boss: "mvp", lootRolls: 2 },
];

export const ORC_DUNGEON_TRAITS = {
  orc_dungeon_zombie: ["undead", "undead", "medium"],
  orc_dungeon_skeleton: ["undead", "undead", "medium"],
  orc_dungeon_zenorc: ["demihuman", "shadow", "medium"],
  orc_dungeon_drainliar: ["brute", "shadow", "small"],
  orc_dungeon_steel_chonchon: ["insect", "wind", "small"],
  orc_dungeon_lady: ["demihuman", "earth", "medium"],
  orc_dungeon_hero: ["demihuman", "earth", "large"],
  orc_dungeon_lord: ["demihuman", "earth", "large"],
};

export const ORC_DUNGEON_STAGE = {
  id: "orc_dungeon", after: "sphinx", tier: 5, gs: 640,
  map: "goblin_pit", bgm: "orc_village", runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  syncWaveStats: true,
  waves: [
    { from: 0, to: 120, pool: ["orc_dungeon_zombie", "orc_dungeon_skeleton", "orc_dungeon_zenorc", "orc_dungeon_drainliar"], perSecond: 1.6, maxAlive: 72 },
    { from: 120, to: 300, pool: ["orc_dungeon_skeleton", "orc_dungeon_zenorc", "orc_dungeon_drainliar", "orc_dungeon_steel_chonchon"], perSecond: 2.4, maxAlive: 118 },
    { from: 300, to: 540, pool: ["orc_dungeon_zenorc", "orc_dungeon_drainliar", "orc_dungeon_steel_chonchon", "orc_dungeon_zombie", "orc_dungeon_skeleton"], perSecond: 3.2, maxAlive: 165 },
    { from: 540, to: 840, pool: ["orc_dungeon_drainliar", "orc_dungeon_steel_chonchon", "orc_dungeon_zombie", "orc_dungeon_skeleton", "orc_dungeon_zenorc", "orc_dungeon_drainliar"], perSecond: 4.1, maxAlive: 220 },
    { from: 840, to: 960, pool: ["orc_dungeon_steel_chonchon", "orc_dungeon_zombie", "orc_dungeon_skeleton", "orc_dungeon_zenorc", "orc_dungeon_drainliar"], perSecond: 4.5, maxAlive: 240 },
  ],
  // Final boss enters at 14:00, as requested for the new chapter.
  bosses: [{ t: 300, id: "orc_dungeon_lady" }, { t: 540, id: "orc_dungeon_hero" }, { t: 840, id: "orc_dungeon_lord" }],
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 10, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// Tier 5 gear (weapons 95131-95138, armor 95121-95126) rotating as drops.
export const ORC_DUNGEON_GEAR = {
  orc_dungeon_zombie: [{ id: 95132, rate: 10 }, { id: 95122, rate: 12 }],
  orc_dungeon_skeleton: [{ id: 95133, rate: 11 }, { id: 95123, rate: 13 }],
  orc_dungeon_zenorc: [{ id: 95134, rate: 12 }, { id: 95124, rate: 14 }],
  orc_dungeon_drainliar: [{ id: 95135, rate: 13 }, { id: 95125, rate: 15 }],
  orc_dungeon_steel_chonchon: [{ id: 95136, rate: 14 }, { id: 95126, rate: 10 }],
  orc_dungeon_lady: [{ id: 95137, rate: 150 }, { id: 95121, rate: 100 }, { id: 95301, rate: 120 }, { id: 95302, rate: 120 }, { id: 95321, rate: 120 }],
  orc_dungeon_hero: [{ id: 95138, rate: 150 }, { id: 95122, rate: 100 }],
  orc_dungeon_lord: [{ id: 95131, rate: 250 }, { id: 95131, rate: 200 }, { id: 95123, rate: 150 }],
};

const names = {
  [ORC_DUNGEON_NAME]: ["Orc Dungeon", "獸人洞窟", "Caverna dos Orcs", "オークダンジョン"],
  "Bajo la aldea orca": ["Under Orc Village", "獸人村地下", "Sob a Aldeia Orc", "オーク村の地下"],
  "Zombi Orco": ["Orc Zombie", "獸人腐屍", "Zumbi Orc", "オークゾンビ"],
  "Esqueleto Orco": ["Orc Skeleton", "邪骸獸人", "Esqueleto Orc", "オークスケルトン"],
  "Zenorc": ["Zenorc", "茲諾克", "Zenorc", "ゼノーク"],
  "Drainliar": ["Drainliar", "紅蝙蝠", "Drainliar", "ドレインリアー"],
  "Chonchon de Acero": ["Steel Chonchon", "鋼鐵蒼蠅", "Chonchon de Aço", "スチールチョンチョン"],
  "Dama Orca": ["Orc Lady", "獸人女士", "Dama Orc", "オークレディ"],
  "Héroe Orco": ["Orc Hero", "獸人英雄", "Herói Orc", "オークヒーロー"],
  "Jefe Orco": ["Orc Lord", "獸人酋長", "Chefe Orc", "オークロード"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function orcDungeonText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}
