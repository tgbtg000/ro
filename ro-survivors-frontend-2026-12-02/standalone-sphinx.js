export const SPHINX_ID = "sphinx";
export const SPHINX_NAME = "Esfinge de Morroc";

// Chapter 3, first expedition. Monsters, gear and cards are taken from the
// official Sphinx dungeon; the Survivors gameplay is unchanged. Terrain and
// BGM reuse the Morroc Pyramid pack until a native Sphinx map is imported.
// Variants borrow existing sprites, like the Snow Festival monsters.
export const SPHINX_MONSTERS = [
  { id: "zerom", name: "Zerom", sprite: "mimic", level: 72, hp: 3100, speed: 142, damage: 40, exp: 20, radius: 15 },
  { id: "requiem", name: "Requiem", sprite: "mummy", level: 73, hp: 4600, speed: 96, damage: 45, exp: 23, radius: 18, undead: true },
  { id: "sphinx_matyr", name: "Matyr", sprite: "matyr", level: 73, hp: 3900, speed: 158, damage: 43, exp: 22, radius: 16 },
  { id: "sphinx_mimic", name: "Mimic", sprite: "mimic", level: 74, hp: 5200, speed: 124, damage: 47, exp: 25, radius: 19 },
  { id: "pasana", name: "Pasana", sprite: "isis", level: 75, hp: 6100, speed: 112, damage: 50, exp: 27, radius: 20 },
  { id: "minorous", name: "Minorous", sprite: "wooden_golem", level: 75, hp: 3900000, speed: 108, damage: 152, exp: 2000, radius: 34, scale: 1.5, boss: "mini" },
  { id: "anubis", name: "Anubis", sprite: "matyr", level: 76, hp: 3200000, speed: 132, damage: 146, exp: 1800, radius: 30, scale: 1.6, boss: "mini" },
  { id: "pharaoh", name: "Pharaoh", sprite: "osiris", level: 76, hp: 7600000, speed: 116, damage: 178, exp: 5200, radius: 44, scale: 1.45, boss: "mvp", lootRolls: 2 },
];

export const SPHINX_TRAITS = {
  zerom: ["formless", "neutral", "small"], requiem: ["undead", "undead", "medium"],
  sphinx_matyr: ["brute", "shadow", "medium"], sphinx_mimic: ["formless", "neutral", "medium"],
  pasana: ["demihuman", "fire", "medium"], minorous: ["brute", "fire", "large"],
  anubis: ["demihuman", "undead", "large"], pharaoh: ["demihuman", "shadow", "large"],
};

export const SPHINX_STAGE = {
  map: "pyramid", bgm: "glast", runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  syncWaveStats: true,
  waves: [
    { from: 0, to: 120, pool: ["zerom", "sphinx_matyr", "requiem"], perSecond: 1.6, maxAlive: 72 },
    { from: 120, to: 300, pool: ["sphinx_matyr", "requiem", "sphinx_mimic", "zerom"], perSecond: 2.4, maxAlive: 118 },
    { from: 300, to: 540, pool: ["requiem", "pasana", "sphinx_mimic", "sphinx_matyr"], perSecond: 3.2, maxAlive: 165 },
    { from: 540, to: 840, pool: ["pasana", "sphinx_mimic", "requiem", "pasana", "sphinx_matyr"], perSecond: 4.1, maxAlive: 220 },
    { from: 840, to: 960, pool: ["pasana", "requiem", "sphinx_mimic", "zerom"], perSecond: 4.5, maxAlive: 240 },
  ],
  // Final boss enters at 14:00, as requested for the new chapter.
  bosses: [{ t: 300, id: "anubis" }, { t: 540, id: "minorous" }, { t: 840, id: "pharaoh" }],
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 9, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// New Chapter 3 gear (custom IDs, icons borrowed in the manifest).
export const SPHINX_GEAR = {
  zerom: [{ id: 95125, rate: 12 }, { id: 95124, rate: 8 }],
  requiem: [{ id: 95123, rate: 15 }, { id: 95136, rate: 10 }, { id: 95126, rate: 8 }],
  sphinx_matyr: [{ id: 95125, rate: 18 }, { id: 95124, rate: 10 }],
  sphinx_mimic: [{ id: 95126, rate: 20 }, { id: 95133, rate: 12 }, { id: 95124, rate: 12 }],
  pasana: [{ id: 95122, rate: 20 }, { id: 95135, rate: 12 }, { id: 95123, rate: 12 }],
  anubis: [{ id: 95122, rate: 150 }, { id: 95134, rate: 120 }, { id: 95138, rate: 100 }, { id: 95126, rate: 100 }],
  minorous: [{ id: 95123, rate: 150 }, { id: 95132, rate: 120 }, { id: 95137, rate: 100 }, { id: 95124, rate: 100 }],
  pharaoh: [{ id: 95121, rate: 250 }, { id: 95131, rate: 200 }, { id: 95126, rate: 200 }, { id: 95122, rate: 150 }],
};

const names = {
  [SPHINX_NAME]: ["Sphinx Dungeon", "獅身人面像地下密穴", "Esfinge de Morroc", "スフィンクスダンジョン"],
  "Cámara del faraón": ["Pharaoh's Chamber", "法老王之室", "Câmara do Faraó", "ファラオの間"],
  Zerom: ["Zerom", "邪骸戰士", "Zerom", "ゼロム"],
  Requiem: ["Requiem", "馬爾杜克", "Requiem", "レクイエム"],
  Matyr: ["Matyr", "黑狐", "Matyr", "マーター"],
  Mimic: ["Mimic", "米米克", "Mímico", "ミミック"],
  Pasana: ["Pasana", "帕薩納", "Pasana", "パサナ"],
  Minorous: ["Minorous", "米洛斯", "Minorous", "ミノタウロス"],
  Anubis: ["Anubis", "阿努比斯", "Anúbis", "アヌビス"],
  Pharaoh: ["Pharaoh", "法老王", "Faraó", "ファラオ"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function sphinxText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}
