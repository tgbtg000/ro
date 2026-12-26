export const KUNLUN_ID = "kunlun";
export const KUNLUN_NAME = "Cueva de Kunlun";

// Chapter 3 stage 5 (after amatsu, tier 5, GS 730). Official RO monsters;
// Survivors gameplay unchanged. Variants borrow existing sprites (sprite field),
// terrain/BGM reuse prt_maze02/louyang packs until native maps are imported.
export const KUNLUN_MONSTERS = [
  { id: "kunlun_blood_butterfly", name: "Mariposa Sangrienta", sprite: "creamy", level: 84, hp: 5300, speed: 158, damage: 66, exp: 35, radius: 15 },
  { id: "kunlun_peach_tree", name: "Melocotonero Viviente", sprite: "live_peach_tree", level: 85, hp: 9300, speed: 100, damage: 79, exp: 42, radius: 20 },
  { id: "kunlun_zipper_bear", name: "Oso Cremallera", sprite: "bigfoot", level: 86, hp: 6800, speed: 122, damage: 72, exp: 38, radius: 17 },
  { id: "kunlun_evil_cloud", name: "Ermitaño Nube Maligna", sprite: "elder", level: 86, hp: 6100, speed: 110, damage: 82, exp: 41, radius: 16 },
  { id: "kunlun_leopard", name: "Leopardo", sprite: "cat_o_nine_tail", level: 87, hp: 5300, speed: 158, damage: 66, exp: 35, radius: 15 },
  { id: "kunlun_fairy", name: "Hada", sprite: "sohee", level: 87, hp: 6100, speed: 110, damage: 82, exp: 41, radius: 16 },
  { id: "kunlun_ginseng", name: "Ginseng", sprite: "mandragora", level: 87, hp: 4900, speed: 145, damage: 63, exp: 31, radius: 14 },
  { id: "kunlun_evil_cloud_elder", name: "Gran Ermitaño Nube Maligna", sprite: "elder", level: 86, hp: 5350000, speed: 118, damage: 236, exp: 2990, radius: 32, scale: 1.5, boss: "mini" },
  { id: "kunlun_ginseng_king", name: "Rey Ginseng", sprite: "mandragora", level: 87, hp: 6136700, speed: 110, damage: 247, exp: 3383, radius: 34, scale: 1.6, boss: "mini" },
  { id: "gon_snake_lord", name: "Señor Serpiente Oscura", sprite: "dark_snake_lord", level: 87, hp: 11958700, speed: 114, damage: 283, exp: 8182, radius: 44, scale: 1.45, boss: "mvp", lootRolls: 2 },
];

export const KUNLUN_TRAITS = {
  kunlun_blood_butterfly: ["insect", "wind", "small"],
  kunlun_peach_tree: ["plant", "earth", "large"],
  kunlun_zipper_bear: ["brute", "shadow", "medium"],
  kunlun_evil_cloud: ["demihuman", "neutral", "medium"],
  kunlun_leopard: ["brute", "earth", "medium"],
  kunlun_fairy: ["demihuman", "wind", "medium"],
  kunlun_ginseng: ["plant", "earth", "small"],
  kunlun_evil_cloud_elder: ["demihuman", "neutral", "large"],
  kunlun_ginseng_king: ["plant", "earth", "medium"],
  gon_snake_lord: ["brute", "shadow", "large"],
};

export const KUNLUN_STAGE = {
  id: "kunlun", after: "amatsu", tier: 5, gs: 730,
  map: "prt_maze02", bgm: "louyang", runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  syncWaveStats: true,
  waves: [
    { from: 0, to: 120, pool: ["kunlun_blood_butterfly", "kunlun_peach_tree", "kunlun_zipper_bear", "kunlun_evil_cloud"], perSecond: 1.6, maxAlive: 72 },
    { from: 120, to: 300, pool: ["kunlun_peach_tree", "kunlun_zipper_bear", "kunlun_evil_cloud", "kunlun_leopard"], perSecond: 2.4, maxAlive: 118 },
    { from: 300, to: 540, pool: ["kunlun_zipper_bear", "kunlun_evil_cloud", "kunlun_leopard", "kunlun_fairy", "kunlun_ginseng"], perSecond: 3.2, maxAlive: 165 },
    { from: 540, to: 840, pool: ["kunlun_evil_cloud", "kunlun_leopard", "kunlun_fairy", "kunlun_ginseng", "kunlun_blood_butterfly", "kunlun_evil_cloud"], perSecond: 4.1, maxAlive: 220 },
    { from: 840, to: 960, pool: ["kunlun_leopard", "kunlun_fairy", "kunlun_ginseng", "kunlun_blood_butterfly", "kunlun_peach_tree"], perSecond: 4.5, maxAlive: 240 },
  ],
  // Final boss enters at 14:00, as requested for the new chapter.
  bosses: [{ t: 300, id: "kunlun_evil_cloud_elder" }, { t: 540, id: "kunlun_ginseng_king" }, { t: 840, id: "gon_snake_lord" }],
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 13, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// Tier 5 gear (weapons 95131-95138, armor 95121-95126) rotating as drops.
export const KUNLUN_GEAR = {
  kunlun_blood_butterfly: [{ id: 95135, rate: 10 }, { id: 95125, rate: 12 }],
  kunlun_peach_tree: [{ id: 95136, rate: 11 }, { id: 95126, rate: 13 }],
  kunlun_zipper_bear: [{ id: 95137, rate: 12 }, { id: 95121, rate: 14 }],
  kunlun_evil_cloud: [{ id: 95138, rate: 13 }, { id: 95122, rate: 15 }],
  kunlun_leopard: [{ id: 95131, rate: 14 }, { id: 95123, rate: 10 }],
  kunlun_fairy: [{ id: 95132, rate: 15 }, { id: 95124, rate: 11 }],
  kunlun_ginseng: [{ id: 95133, rate: 10 }, { id: 95125, rate: 12 }],
  kunlun_evil_cloud_elder: [{ id: 95134, rate: 150 }, { id: 95126, rate: 100 }, { id: 95307, rate: 120 }, { id: 95308, rate: 120 }, { id: 95324, rate: 120 }],
  kunlun_ginseng_king: [{ id: 95135, rate: 150 }, { id: 95121, rate: 100 }],
  gon_snake_lord: [{ id: 95134, rate: 250 }, { id: 95136, rate: 200 }, { id: 95122, rate: 150 }],
};

const names = {
  [KUNLUN_NAME]: ["Kunlun Cave", "崑崙密穴", "Caverna de Kunlun", "崑崙密穴"],
  "Montaña de Kunlun": ["Kunlun Mountain", "崑崙山", "Montanha de Kunlun", "崑崙山"],
  "Mariposa Sangrienta": ["Blood Butterfly", "血蝴蝶", "Borboleta Sangrenta", "血蝶"],
  "Melocotonero Viviente": ["Live Peach Tree", "猴桃木", "Pessegueiro Vivo", "桃の木"],
  "Oso Cremallera": ["Zipper Bear", "拉鏈熊", "Urso Zíper", "ジッパーベア"],
  "Ermitaño Nube Maligna": ["Evil Cloud Hermit", "惡雲仙人", "Eremita Nuvem Maligna", "悪雲仙人"],
  "Leopardo": ["Wild Leopard", "小花豹", "Leopardo", "子豹"],
  "Hada": ["Fairy", "妖仙女", "Fada", "妖仙女"],
  "Ginseng": ["Ginseng", "人蔘精", "Ginseng", "人参精"],
  "Gran Ermitaño Nube Maligna": ["Evil Cloud Elder", "惡雲仙人長老", "Grande Eremita Nuvem Maligna", "悪雲仙人長老"],
  "Rey Ginseng": ["Ginseng King", "人蔘精王", "Rei Ginseng", "人参精王"],
  "Señor Serpiente Oscura": ["Dark Snake Lord", "墨蛇君", "Senhor Serpente Sombria", "墨蛇君"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function kunlunText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}
