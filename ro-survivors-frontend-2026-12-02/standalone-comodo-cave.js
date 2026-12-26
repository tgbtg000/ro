export const COMODO_CAVE_ID = "comodo_cave";
export const COMODO_CAVE_NAME = "Cueva de Comodo";

// Chapter 3 stage 3 (after orc_dungeon, tier 5, GS 670). Official RO monsters;
// Survivors gameplay unchanged. Variants borrow existing sprites (sprite field),
// terrain/BGM reuse byalan_field/byalan packs until native maps are imported.
export const COMODO_CAVE_MONSTERS = [
  { id: "comodo_medusa", name: "Medusa", sprite: "isis", level: 78, hp: 4900, speed: 110, damage: 65, exp: 33, radius: 16 },
  { id: "comodo_megalith", name: "Megalito", sprite: "wooden_golem", level: 79, hp: 7400, speed: 100, damage: 63, exp: 34, radius: 20 },
  { id: "comodo_stalactic_golem", name: "Gólem Estalactita", sprite: "stone_shooter", level: 80, hp: 7400, speed: 100, damage: 63, exp: 34, radius: 20 },
  { id: "comodo_nereid", name: "Nereida", sprite: "merman", level: 80, hp: 4900, speed: 110, damage: 65, exp: 33, radius: 16 },
  { id: "comodo_tri_joint", name: "Triarticulado", sprite: "argiope", level: 81, hp: 5400, speed: 122, damage: 58, exp: 30, radius: 17 },
  { id: "comodo_sea_otter_skel", name: "Piraña Esqueleto", sprite: "sword_fish", level: 81, hp: 4300, speed: 158, damage: 53, exp: 28, radius: 15, undead: true },
  { id: "comodo_medusa_queen", name: "Reina Medusa", sprite: "isis", level: 80, hp: 4265000, speed: 118, damage: 188, exp: 2383, radius: 32, scale: 1.5, boss: "mini" },
  { id: "comodo_stalactic_king", name: "Rey Estalactita", sprite: "stone_shooter", level: 81, hp: 4892200, speed: 110, damage: 197, exp: 2697, radius: 34, scale: 1.6, boss: "mini" },
  { id: "comodo_tao_gunka", name: "Tao Gunka", sprite: "wooden_golem", level: 81, hp: 9533400, speed: 114, damage: 226, exp: 6523, radius: 44, scale: 1.45, boss: "mvp", lootRolls: 2 },
];

export const COMODO_CAVE_TRAITS = {
  comodo_medusa: ["demihuman", "neutral", "medium"],
  comodo_megalith: ["formless", "neutral", "large"],
  comodo_stalactic_golem: ["formless", "neutral", "large"],
  comodo_nereid: ["demihuman", "water", "medium"],
  comodo_tri_joint: ["insect", "earth", "small"],
  comodo_sea_otter_skel: ["fish", "undead", "small"],
  comodo_medusa_queen: ["demihuman", "neutral", "large"],
  comodo_stalactic_king: ["formless", "neutral", "large"],
  comodo_tao_gunka: ["demon", "neutral", "large"],
};

export const COMODO_CAVE_STAGE = {
  id: "comodo_cave", after: "orc_dungeon", tier: 5, gs: 670,
  map: "byalan_field", bgm: "byalan", runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  syncWaveStats: true,
  waves: [
    { from: 0, to: 120, pool: ["comodo_medusa", "comodo_megalith", "comodo_stalactic_golem", "comodo_nereid"], perSecond: 1.6, maxAlive: 72 },
    { from: 120, to: 300, pool: ["comodo_megalith", "comodo_stalactic_golem", "comodo_nereid", "comodo_tri_joint"], perSecond: 2.4, maxAlive: 118 },
    { from: 300, to: 540, pool: ["comodo_stalactic_golem", "comodo_nereid", "comodo_tri_joint", "comodo_sea_otter_skel", "comodo_medusa"], perSecond: 3.2, maxAlive: 165 },
    { from: 540, to: 840, pool: ["comodo_nereid", "comodo_tri_joint", "comodo_sea_otter_skel", "comodo_medusa", "comodo_megalith", "comodo_nereid"], perSecond: 4.1, maxAlive: 220 },
    { from: 840, to: 960, pool: ["comodo_tri_joint", "comodo_sea_otter_skel", "comodo_medusa", "comodo_megalith", "comodo_stalactic_golem"], perSecond: 4.5, maxAlive: 240 },
  ],
  // Final boss enters at 14:00, as requested for the new chapter.
  bosses: [{ t: 300, id: "comodo_medusa_queen" }, { t: 540, id: "comodo_stalactic_king" }, { t: 840, id: "comodo_tao_gunka" }],
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 11, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// Tier 5 gear (weapons 95131-95138, armor 95121-95126) rotating as drops.
export const COMODO_CAVE_GEAR = {
  comodo_medusa: [{ id: 95133, rate: 10 }, { id: 95123, rate: 12 }],
  comodo_megalith: [{ id: 95134, rate: 11 }, { id: 95124, rate: 13 }],
  comodo_stalactic_golem: [{ id: 95135, rate: 12 }, { id: 95125, rate: 14 }],
  comodo_nereid: [{ id: 95136, rate: 13 }, { id: 95126, rate: 15 }],
  comodo_tri_joint: [{ id: 95137, rate: 14 }, { id: 95121, rate: 10 }],
  comodo_sea_otter_skel: [{ id: 95138, rate: 15 }, { id: 95122, rate: 11 }],
  comodo_medusa_queen: [{ id: 95131, rate: 150 }, { id: 95123, rate: 100 }, { id: 95303, rate: 120 }, { id: 95304, rate: 120 }, { id: 95322, rate: 120 }],
  comodo_stalactic_king: [{ id: 95132, rate: 150 }, { id: 95124, rate: 100 }],
  comodo_tao_gunka: [{ id: 95132, rate: 250 }, { id: 95133, rate: 200 }, { id: 95125, rate: 150 }],
};

const names = {
  [COMODO_CAVE_NAME]: ["Comodo Cave", "克魔島鐘乳石洞穴", "Caverna de Comodo", "コモド鍾乳洞"],
  "Bajo Comodo": ["Beneath Comodo", "克魔島地下", "Sob Comodo", "コモドの地下"],
  "Medusa": ["Medusa", "米杜沙", "Medusa", "メデューサ"],
  "Megalito": ["Megalith", "邪惡摩艾", "Megalito", "メガリス"],
  "Gólem Estalactita": ["Stalactic Golem", "鐘乳巨石怪", "Golem Estalactite", "スタラクティックゴーレム"],
  "Nereida": ["Nereid", "奈利蟲", "Nereida", "ネレイド"],
  "Triarticulado": ["Tri Joint", "三葉蟲", "Triarticulado", "トライジョイント"],
  "Piraña Esqueleto": ["Skeleton Piranha", "邪骸食人魚", "Piranha Esqueleto", "スケルトンピラニア"],
  "Reina Medusa": ["Medusa Queen", "米杜沙女王", "Rainha Medusa", "メデューサクイーン"],
  "Rey Estalactita": ["Stalactic King", "鐘乳石巨人", "Rei Estalactite", "鍾乳石の巨人"],
  "Tao Gunka": ["Tao Gunka", "塔奧群卡", "Tao Gunka", "タオグンカ"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function comodoCaveText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}
