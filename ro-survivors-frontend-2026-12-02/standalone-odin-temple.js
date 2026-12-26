export const ODIN_TEMPLE_ID = "odin_temple";
export const ODIN_TEMPLE_NAME = "Templo de Odín";
export const ODIN_TEMPLE_GEAR_SCORE = 910; // recommended gear score, levels 112-116

// Chapter 3, stage 10 (tier 5). Monsters, gear and cards are taken from the
// official Odin Temple; the Survivors gameplay is unchanged. Terrain and BGM
// reuse the prt_throne/endless pack until a native map is imported.
// Variants borrow existing sprites, like the Snow Festival monsters.
export const ODIN_TEMPLE_MONSTERS = [
  { id: "odin_temple_plasma", name: "Plasma", sprite: "marine_sphere", level: 112, hp: 9400, speed: 144, damage: 125, exp: 64, radius: 15 },
  { id: "odin_temple_plasma_red", name: "Red Plasma", sprite: "marine_sphere", level: 113, hp: 11100, speed: 148, damage: 133, exp: 69, radius: 15 },
  { id: "odin_temple_skogul", name: "Skogul", sprite: "alice", level: 114, hp: 14400, speed: 142, damage: 144, exp: 75, radius: 18 },
  { id: "odin_temple_frus", name: "Frus", sprite: "whisper_boss", level: 114, hp: 15000, speed: 146, damage: 147, exp: 78, radius: 18 },
  { id: "odin_temple_skeggiold", name: "Skeggiold", sprite: "angeling", level: 115, hp: 16600, speed: 110, damage: 155, exp: 83, radius: 20 },
  { id: "odin_temple_skeggiold_elder", name: "Elder Skeggiold", sprite: "angeling", level: 116, hp: 10260400, speed: 114, damage: 433, exp: 5685, radius: 34, scale: 1.6, boss: "mini" },
  { id: "odin_temple_valkyrie", name: "Valkyrie", sprite: "alice", level: 116, hp: 11924200, speed: 150, damage: 449, exp: 6239, radius: 33, scale: 1.6, boss: "mini" },
  { id: "odin_temple_randgris", name: "Randgris", sprite: "alice", level: 116, hp: 23848500, speed: 146, damage: 549, exp: 17193, radius: 46, scale: 2.2, boss: "mvp", lootRolls: 2 },
];

export const ODIN_TEMPLE_TRAITS = {
  odin_temple_plasma: ["formless", "neutral", "small"],
  odin_temple_plasma_red: ["formless", "fire", "small"],
  odin_temple_skogul: ["angel", "holy", "medium"],
  odin_temple_frus: ["angel", "holy", "medium"],
  odin_temple_skeggiold: ["angel", "holy", "medium"],
  odin_temple_skeggiold_elder: ["angel", "holy", "large"],
  odin_temple_valkyrie: ["angel", "holy", "large"],
  odin_temple_randgris: ["angel", "holy", "large"],
};

export const ODIN_TEMPLE_STAGE = {
  map: "prt_throne", bgm: "endless", runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  syncWaveStats: true,
  waves: [
    { from: 0, to: 120, pool: ["odin_temple_plasma", "odin_temple_plasma_red", "odin_temple_skogul"], perSecond: 1.6, maxAlive: 72 },
    { from: 120, to: 300, pool: ["odin_temple_plasma_red", "odin_temple_skogul", "odin_temple_frus", "odin_temple_plasma"], perSecond: 2.4, maxAlive: 118 },
    { from: 300, to: 540, pool: ["odin_temple_skogul", "odin_temple_frus", "odin_temple_skeggiold", "odin_temple_plasma_red"], perSecond: 3.2, maxAlive: 165 },
    { from: 540, to: 840, pool: ["odin_temple_frus", "odin_temple_skeggiold", "odin_temple_skogul", "odin_temple_frus", "odin_temple_plasma_red"], perSecond: 4.1, maxAlive: 220 },
    { from: 840, to: 960, pool: ["odin_temple_skeggiold", "odin_temple_frus", "odin_temple_skogul", "odin_temple_plasma"], perSecond: 4.5, maxAlive: 240 },
  ],
  // Final boss enters at 14:00, as requested for the new chapter.
  bosses: [{ t: 300, id: "odin_temple_skeggiold_elder" }, { t: 540, id: "odin_temple_valkyrie" }, { t: 840, id: "odin_temple_randgris" }],
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 19, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// Tier 5 gear drops: weapons 95131-95138 / armor 95121-95126, rotating by stage.
export const ODIN_TEMPLE_GEAR = {
  odin_temple_plasma: [{ id: 95135, rate: 12 }, { id: 95125, rate: 8 }],
  odin_temple_plasma_red: [{ id: 95136, rate: 14 }, { id: 95126, rate: 10 }],
  odin_temple_skogul: [{ id: 95137, rate: 16 }, { id: 95121, rate: 12 }],
  odin_temple_frus: [{ id: 95138, rate: 18 }, { id: 95122, rate: 14 }],
  odin_temple_skeggiold: [{ id: 95131, rate: 20 }, { id: 95123, rate: 16 }],
  odin_temple_skeggiold_elder: [{ id: 95132, rate: 150 }, { id: 95124, rate: 100 }, { id: 95319, rate: 120 }, { id: 95320, rate: 120 }],
  odin_temple_valkyrie: [{ id: 95133, rate: 150 }, { id: 95125, rate: 100 }],
  odin_temple_randgris: [{ id: 95134, rate: 250 }, { id: 95126, rate: 200 }, { id: 95137, rate: 150 }],
};

const names = {
  [ODIN_TEMPLE_NAME]: ["Odin Temple", "奧丁神殿", "Templo de Odin", "オーディン神殿"],
  "Isla de Odín": ["Odin's Island", "奧丁島", "Ilha de Odin", "オーディン島"],
  "Plasma": ["Plasma", "等離子體", "Plasma", "プラズマ"],
  "Red Plasma": ["Red Plasma", "紅色等離子體", "Plasma Vermelho", "レッドプラズマ"],
  "Skogul": ["Skogul", "皮影魔", "Skogul", "スコグル"],
  "Frus": ["Frus", "彩色皮影魔", "Frus", "フルス"],
  "Skeggiold": ["Skeggiold", "方體惡魔", "Skeggiold", "スケゴルト"],
  "Elder Skeggiold": ["Elder Skeggiold", "方體惡魔長老", "Skeggiold Ancião", "エルダースケゴルト"],
  "Valkyrie": ["Valkyrie", "巴基力", "Valquíria", "ヴァルキリー"],
  "Randgris": ["Randgris", "蘭特克力斯", "Randgris", "ランドグリス"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function odinTempleText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}
