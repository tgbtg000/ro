export const ABYSS_LAKE_ID = "abyss_lake";
export const ABYSS_LAKE_NAME = "Lago del Abismo";
export const ABYSS_LAKE_GEAR_SCORE = 790; // recommended gear score, levels 96-100

// Chapter 3, stage 6 (tier 5). Monsters, gear and cards are taken from the
// official Abyss Lake; the Survivors gameplay is unchanged. Terrain and BGM
// reuse the sunken/sunken pack until a native map is imported.
// Variants borrow existing sprites, like the Snow Festival monsters.
export const ABYSS_LAKE_MONSTERS = [
  { id: "abyss_lake_dragon_egg", name: "Dragon Egg", sprite: "peco_egg", level: 96, hp: 4600, speed: 0, damage: 60, exp: 32, radius: 16 },
  { id: "abyss_lake_novus", name: "Novus", sprite: "petite", level: 96, hp: 6000, speed: 150, damage: 74, exp: 37, radius: 16 },
  { id: "abyss_lake_acidus", name: "Acidus", sprite: "petite_sky", level: 97, hp: 8100, speed: 138, damage: 81, exp: 42, radius: 19 },
  { id: "abyss_lake_ferus_gray", name: "Gray Ferus", sprite: "dragon_tail", level: 98, hp: 9900, speed: 126, damage: 88, exp: 48, radius: 21 },
  { id: "abyss_lake_mimic", name: "Mimic", sprite: "mimic", level: 98, hp: 9200, speed: 124, damage: 83, exp: 44, radius: 19 },
  { id: "abyss_lake_ferus_red", name: "Red Ferus", sprite: "dragon_tail", level: 99, hp: 5992000, speed: 130, damage: 264, exp: 3348, radius: 32, scale: 1.5, boss: "mini" },
  { id: "abyss_lake_hydrolancer", name: "Hydrolancer", sprite: "strouf", level: 99, hp: 6696900, speed: 122, damage: 271, exp: 3525, radius: 34, scale: 1.6, boss: "mini" },
  { id: "abyss_lake_detale", name: "Detale", sprite: "petite_sky", level: 100, hp: 13746300, speed: 118, damage: 321, exp: 9517, radius: 46, scale: 2.2, boss: "mvp", lootRolls: 2 },
];

export const ABYSS_LAKE_TRAITS = {
  abyss_lake_dragon_egg: ["dragon", "neutral", "small"],
  abyss_lake_novus: ["dragon", "earth", "small"],
  abyss_lake_acidus: ["dragon", "wind", "medium"],
  abyss_lake_ferus_gray: ["dragon", "earth", "large"],
  abyss_lake_mimic: ["formless", "neutral", "medium"],
  abyss_lake_ferus_red: ["dragon", "fire", "large"],
  abyss_lake_hydrolancer: ["dragon", "water", "large"],
  abyss_lake_detale: ["dragon", "shadow", "large"],
};

export const ABYSS_LAKE_STAGE = {
  map: "sunken", bgm: "sunken", runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  syncWaveStats: true,
  waves: [
    { from: 0, to: 120, pool: ["abyss_lake_dragon_egg", "abyss_lake_novus", "abyss_lake_acidus"], perSecond: 1.6, maxAlive: 72 },
    { from: 120, to: 300, pool: ["abyss_lake_novus", "abyss_lake_acidus", "abyss_lake_ferus_gray", "abyss_lake_dragon_egg"], perSecond: 2.4, maxAlive: 118 },
    { from: 300, to: 540, pool: ["abyss_lake_acidus", "abyss_lake_ferus_gray", "abyss_lake_mimic", "abyss_lake_novus"], perSecond: 3.2, maxAlive: 165 },
    { from: 540, to: 840, pool: ["abyss_lake_ferus_gray", "abyss_lake_mimic", "abyss_lake_acidus", "abyss_lake_ferus_gray", "abyss_lake_novus"], perSecond: 4.1, maxAlive: 220 },
    { from: 840, to: 960, pool: ["abyss_lake_mimic", "abyss_lake_ferus_gray", "abyss_lake_acidus", "abyss_lake_dragon_egg"], perSecond: 4.5, maxAlive: 240 },
  ],
  // Final boss enters at 14:00, as requested for the new chapter.
  bosses: [{ t: 300, id: "abyss_lake_ferus_red" }, { t: 540, id: "abyss_lake_hydrolancer" }, { t: 840, id: "abyss_lake_detale" }],
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 15, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// Tier 5 gear drops: weapons 95131-95138 / armor 95121-95126, rotating by stage.
export const ABYSS_LAKE_GEAR = {
  abyss_lake_dragon_egg: [{ id: 95131, rate: 12 }, { id: 95121, rate: 8 }],
  abyss_lake_novus: [{ id: 95132, rate: 14 }, { id: 95122, rate: 10 }],
  abyss_lake_acidus: [{ id: 95133, rate: 16 }, { id: 95123, rate: 12 }],
  abyss_lake_ferus_gray: [{ id: 95134, rate: 18 }, { id: 95124, rate: 14 }],
  abyss_lake_mimic: [{ id: 95135, rate: 20 }, { id: 95125, rate: 16 }],
  abyss_lake_ferus_red: [{ id: 95136, rate: 150 }, { id: 95126, rate: 100 }, { id: 95311, rate: 120 }, { id: 95312, rate: 120 }],
  abyss_lake_hydrolancer: [{ id: 95137, rate: 150 }, { id: 95121, rate: 100 }],
  abyss_lake_detale: [{ id: 95138, rate: 250 }, { id: 95122, rate: 200 }, { id: 95133, rate: 150 }],
};

const names = {
  [ABYSS_LAKE_NAME]: ["Abyss Lake", "深淵湖", "Lago do Abismo", "アビスレイク"],
  "Orilla de Hugel": ["Hugel Shore", "毀葛湖畔", "Margem de Hugel", "フゲルの湖畔"],
  "Dragon Egg": ["Dragon Egg", "龍蛋", "Ovo de Dragão", "ドラゴンエッグ"],
  "Novus": ["Novus", "諾博斯", "Novus", "ノーヴァス"],
  "Acidus": ["Acidus", "綠貝勒斯", "Acidus", "アシデウス"],
  "Gray Ferus": ["Gray Ferus", "灰俄希托斯", "Ferus Cinzento", "フェルス（灰）"],
  "Mimic": ["Mimic", "邪惡箱", "Mímico", "ミミック"],
  "Red Ferus": ["Red Ferus", "紅俄希托斯", "Ferus Vermelho", "フェルス（赤）"],
  "Hydrolancer": ["Hydrolancer", "三頭龍", "Hidrolancer", "ハイドロランサー"],
  "Detale": ["Detale", "迪塔勒泰晤勒斯", "Detale", "デターレ"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function abyssLakeText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}
