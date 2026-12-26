export const THOR_VOLCANO_ID = "thor_volcano";
export const THOR_VOLCANO_NAME = "Volcán Thor";
export const THOR_VOLCANO_GEAR_SCORE = 850; // recommended gear score, levels 104-108

// Chapter 3, stage 8 (tier 5). Monsters, gear and cards are taken from the
// official Thor Volcano; the Survivors gameplay is unchanged. Terrain and BGM
// reuse the gef_dun01/boss pack until a native map is imported.
// Variants borrow existing sprites, like the Snow Festival monsters.
export const THOR_VOLCANO_MONSTERS = [
  { id: "thor_volcano_kasa", name: "Kasa", sprite: "greatest_general", level: 104, hp: 8000, speed: 120, damage: 97, exp: 49, radius: 18 },
  { id: "thor_volcano_salamander", name: "Salamander", sprite: "side_winder", level: 105, hp: 9700, speed: 152, damage: 104, exp: 53, radius: 17 },
  { id: "thor_volcano_bow_guardian", name: "Bow Guardian", sprite: "raydric_archer", level: 106, hp: 10600, speed: 116, damage: 111, exp: 57, radius: 18 },
  { id: "thor_volcano_sword_guardian", name: "Sword Guardian", sprite: "raydric", level: 107, hp: 12800, speed: 128, damage: 117, exp: 62, radius: 20 },
  { id: "thor_volcano_byorgue", name: "Byorgue", sprite: "khalitzburg", level: 107, hp: 11900, speed: 134, damage: 115, exp: 60, radius: 19 },
  { id: "thor_volcano_byorgue_captain", name: "Byorgue Captain", sprite: "khalitzburg", level: 108, hp: 7737400, speed: 136, damage: 336, exp: 4311, radius: 31, scale: 1.5, boss: "mini" },
  { id: "thor_volcano_sword_guardian_lord", name: "Sword Guardian Lord", sprite: "raydric", level: 108, hp: 9063800, speed: 130, damage: 349, exp: 4753, radius: 35, scale: 1.6, boss: "mini" },
  { id: "thor_volcano_ifrit", name: "Ifrit", sprite: "dark_lord", level: 108, hp: 18127600, speed: 112, damage: 420, exp: 12822, radius: 47, scale: 1.8, boss: "mvp", lootRolls: 2 },
];

export const THOR_VOLCANO_TRAITS = {
  thor_volcano_kasa: ["formless", "fire", "medium"],
  thor_volcano_salamander: ["formless", "fire", "medium"],
  thor_volcano_bow_guardian: ["demihuman", "fire", "medium"],
  thor_volcano_sword_guardian: ["demihuman", "fire", "medium"],
  thor_volcano_byorgue: ["demihuman", "shadow", "medium"],
  thor_volcano_byorgue_captain: ["demihuman", "shadow", "large"],
  thor_volcano_sword_guardian_lord: ["demihuman", "fire", "large"],
  thor_volcano_ifrit: ["formless", "fire", "large"],
};

export const THOR_VOLCANO_STAGE = {
  map: "gef_dun01", bgm: "boss", runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  syncWaveStats: true,
  waves: [
    { from: 0, to: 120, pool: ["thor_volcano_kasa", "thor_volcano_salamander", "thor_volcano_bow_guardian"], perSecond: 1.6, maxAlive: 72 },
    { from: 120, to: 300, pool: ["thor_volcano_salamander", "thor_volcano_bow_guardian", "thor_volcano_sword_guardian", "thor_volcano_kasa"], perSecond: 2.4, maxAlive: 118 },
    { from: 300, to: 540, pool: ["thor_volcano_bow_guardian", "thor_volcano_sword_guardian", "thor_volcano_byorgue", "thor_volcano_salamander"], perSecond: 3.2, maxAlive: 165 },
    { from: 540, to: 840, pool: ["thor_volcano_sword_guardian", "thor_volcano_byorgue", "thor_volcano_bow_guardian", "thor_volcano_sword_guardian", "thor_volcano_salamander"], perSecond: 4.1, maxAlive: 220 },
    { from: 840, to: 960, pool: ["thor_volcano_byorgue", "thor_volcano_sword_guardian", "thor_volcano_bow_guardian", "thor_volcano_kasa"], perSecond: 4.5, maxAlive: 240 },
  ],
  // Final boss enters at 14:00, as requested for the new chapter.
  bosses: [{ t: 300, id: "thor_volcano_byorgue_captain" }, { t: 540, id: "thor_volcano_sword_guardian_lord" }, { t: 840, id: "thor_volcano_ifrit" }],
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 17, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// Tier 5 gear drops: weapons 95131-95138 / armor 95121-95126, rotating by stage.
export const THOR_VOLCANO_GEAR = {
  thor_volcano_kasa: [{ id: 95133, rate: 12 }, { id: 95123, rate: 8 }],
  thor_volcano_salamander: [{ id: 95134, rate: 14 }, { id: 95124, rate: 10 }],
  thor_volcano_bow_guardian: [{ id: 95135, rate: 16 }, { id: 95125, rate: 12 }],
  thor_volcano_sword_guardian: [{ id: 95136, rate: 18 }, { id: 95126, rate: 14 }],
  thor_volcano_byorgue: [{ id: 95137, rate: 20 }, { id: 95121, rate: 16 }],
  thor_volcano_byorgue_captain: [{ id: 95138, rate: 150 }, { id: 95122, rate: 100 }, { id: 95315, rate: 120 }, { id: 95316, rate: 120 }],
  thor_volcano_sword_guardian_lord: [{ id: 95131, rate: 150 }, { id: 95123, rate: 100 }],
  thor_volcano_ifrit: [{ id: 95132, rate: 250 }, { id: 95124, rate: 200 }, { id: 95135, rate: 150 }],
};

const names = {
  [THOR_VOLCANO_NAME]: ["Thor Volcano", "托爾火山", "Vulcão Thor", "トール火山"],
  "Caldera del volcán": ["Volcano Caldera", "火山口", "Caldeira do Vulcão", "火口"],
  "Kasa": ["Kasa", "卡薩", "Kasa", "カーサ"],
  "Salamander": ["Salamander", "火蜥蜴", "Salamandra", "サラマンダー"],
  "Bow Guardian": ["Bow Guardian", "弓守護者", "Guardião Arqueiro", "ボウガーディアン"],
  "Sword Guardian": ["Sword Guardian", "劍守護者", "Guardião Espadachim", "ソードガーディアン"],
  "Byorgue": ["Byorgue", "拜洛格", "Byorgue", "バイオルグ"],
  "Byorgue Captain": ["Byorgue Captain", "拜洛格隊長", "Capitão Byorgue", "バイオルグキャプテン"],
  "Sword Guardian Lord": ["Sword Guardian Lord", "劍守護者領主", "Lorde Guardião Espadachim", "ソードガーディアンロード"],
  "Ifrit": ["Ifrit", "伊芙利特", "Ifrit", "イフリート"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function thorVolcanoText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}
