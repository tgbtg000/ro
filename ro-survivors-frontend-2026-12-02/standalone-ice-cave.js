export const ICE_CAVE_ID = "ice_cave";
export const ICE_CAVE_NAME = "Cueva de Hielo de Rachel";
export const ICE_CAVE_GEAR_SCORE = 820; // recommended gear score, levels 100-104

// Chapter 3, stage 7 (tier 5). Monsters, gear and cards are taken from the
// official Rachel Ice Cave; the Survivors gameplay is unchanged. Terrain and BGM
// reuse the xmas_fild01/xmas pack until a native map is imported.
// Variants borrow existing sprites, like the Snow Festival monsters.
export const ICE_CAVE_MONSTERS = [
  { id: "ice_cave_siroma", name: "Siroma", sprite: "marin", level: 100, hp: 5500, speed: 132, damage: 71, exp: 38, radius: 15 },
  { id: "ice_cave_snowier", name: "Snowier", sprite: "snowier", level: 101, hp: 8300, speed: 118, damage: 87, exp: 45, radius: 19 },
  { id: "ice_cave_iceicle", name: "Iceicle", sprite: "marin", level: 101, hp: 5900, speed: 0, damage: 79, exp: 39, radius: 14 },
  { id: "ice_cave_gazeti", name: "Gazeti", sprite: "alice", level: 102, hp: 9900, speed: 140, damage: 97, exp: 51, radius: 18 },
  { id: "ice_cave_ice_titan", name: "Ice Titan", sprite: "ice_titan", level: 103, hp: 12600, speed: 92, damage: 107, exp: 57, radius: 23 },
  { id: "ice_cave_gazeti_elder", name: "Elder Gazeti", sprite: "alice", level: 103, hp: 6513600, speed: 142, damage: 292, exp: 3652, radius: 30, scale: 1.5, boss: "mini" },
  { id: "ice_cave_ice_titan_king", name: "Ice Titan King", sprite: "ice_titan", level: 104, hp: 7895300, speed: 96, damage: 308, exp: 4145, radius: 38, scale: 1.6, boss: "mini" },
  { id: "ice_cave_ktullanux", name: "Ktullanux", sprite: "garm", level: 104, hp: 15790600, speed: 124, damage: 367, exp: 11053, radius: 46, scale: 1.8, boss: "mvp", lootRolls: 2 },
];

export const ICE_CAVE_TRAITS = {
  ice_cave_siroma: ["formless", "water", "small"],
  ice_cave_snowier: ["formless", "water", "medium"],
  ice_cave_iceicle: ["formless", "water", "small"],
  ice_cave_gazeti: ["demon", "water", "medium"],
  ice_cave_ice_titan: ["formless", "water", "large"],
  ice_cave_gazeti_elder: ["demon", "water", "large"],
  ice_cave_ice_titan_king: ["formless", "water", "large"],
  ice_cave_ktullanux: ["brute", "water", "large"],
};

export const ICE_CAVE_STAGE = {
  map: "xmas_fild01", bgm: "xmas", runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  syncWaveStats: true,
  waves: [
    { from: 0, to: 120, pool: ["ice_cave_siroma", "ice_cave_snowier", "ice_cave_iceicle"], perSecond: 1.6, maxAlive: 72 },
    { from: 120, to: 300, pool: ["ice_cave_snowier", "ice_cave_iceicle", "ice_cave_gazeti", "ice_cave_siroma"], perSecond: 2.4, maxAlive: 118 },
    { from: 300, to: 540, pool: ["ice_cave_iceicle", "ice_cave_gazeti", "ice_cave_ice_titan", "ice_cave_snowier"], perSecond: 3.2, maxAlive: 165 },
    { from: 540, to: 840, pool: ["ice_cave_gazeti", "ice_cave_ice_titan", "ice_cave_iceicle", "ice_cave_gazeti", "ice_cave_snowier"], perSecond: 4.1, maxAlive: 220 },
    { from: 840, to: 960, pool: ["ice_cave_ice_titan", "ice_cave_gazeti", "ice_cave_iceicle", "ice_cave_siroma"], perSecond: 4.5, maxAlive: 240 },
  ],
  // Final boss enters at 14:00, as requested for the new chapter.
  bosses: [{ t: 300, id: "ice_cave_gazeti_elder" }, { t: 540, id: "ice_cave_ice_titan_king" }, { t: 840, id: "ice_cave_ktullanux" }],
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 16, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// Tier 5 gear drops: weapons 95131-95138 / armor 95121-95126, rotating by stage.
export const ICE_CAVE_GEAR = {
  ice_cave_siroma: [{ id: 95132, rate: 12 }, { id: 95122, rate: 8 }],
  ice_cave_snowier: [{ id: 95133, rate: 14 }, { id: 95123, rate: 10 }],
  ice_cave_iceicle: [{ id: 95134, rate: 16 }, { id: 95124, rate: 12 }],
  ice_cave_gazeti: [{ id: 95135, rate: 18 }, { id: 95125, rate: 14 }],
  ice_cave_ice_titan: [{ id: 95136, rate: 20 }, { id: 95126, rate: 16 }],
  ice_cave_gazeti_elder: [{ id: 95137, rate: 150 }, { id: 95121, rate: 100 }, { id: 95313, rate: 120 }, { id: 95314, rate: 120 }],
  ice_cave_ice_titan_king: [{ id: 95138, rate: 150 }, { id: 95122, rate: 100 }],
  ice_cave_ktullanux: [{ id: 95131, rate: 250 }, { id: 95123, rate: 200 }, { id: 95134, rate: 150 }],
};

const names = {
  [ICE_CAVE_NAME]: ["Rachel Ice Cave", "拉赫冰洞", "Caverna de Gelo de Rachel", "ラヘル氷洞窟"],
  "Bajo Rachel": ["Beneath Rachel", "拉赫地下", "Sob Rachel", "ラヘルの地下"],
  "Siroma": ["Siroma", "小雪獸", "Siroma", "シロマ"],
  "Snowier": ["Snowier", "雪獸", "Snowier", "スノウアー"],
  "Iceicle": ["Iceicle", "冰塊", "Iceicle", "アイシクル"],
  "Gazeti": ["Gazeti", "蓋俄斯提", "Gazeti", "ガゼッティ"],
  "Ice Titan": ["Ice Titan", "冰巨人", "Titã de Gelo", "アイスジャイアント"],
  "Elder Gazeti": ["Elder Gazeti", "蓋俄斯提長老", "Gazeti Ancião", "エルダーガゼッティ"],
  "Ice Titan King": ["Ice Titan King", "冰巨人之王", "Rei Titã de Gelo", "アイスジャイアントキング"],
  "Ktullanux": ["Ktullanux", "冰暴騎士克圖拉", "Ktullanux", "クトルラナックス"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function iceCaveText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}
