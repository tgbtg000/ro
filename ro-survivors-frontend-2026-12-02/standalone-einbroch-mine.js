export const EINBROCH_MINE_ID = "einbroch_mine";
export const EINBROCH_MINE_NAME = "Mina de Einbroch";

// Chapter 3 stage 6 (after kunlun, tier 5, GS 760). Official RO monsters;
// Survivors gameplay unchanged. Variants borrow existing sprites (sprite field),
// terrain/BGM reuse anthell02/biolab_b1 packs until native maps are imported.
export const EINBROCH_MINE_MONSTERS = [
  { id: "einbroch_miner", name: "Minero Poseído", sprite: "steam_goblin", level: 87, hp: 7600, speed: 122, damage: 81, exp: 42, radius: 17 },
  { id: "einbroch_iron_trilobite", name: "Trilobite de Hierro", sprite: "argiope", level: 88, hp: 10400, speed: 100, damage: 88, exp: 48, radius: 20 },
  { id: "einbroch_gas", name: "Gas Venenoso", sprite: "whisper", level: 88, hp: 5500, speed: 145, damage: 70, exp: 35, radius: 14 },
  { id: "einbroch_obsidian", name: "Obsidiana", sprite: "stone_shooter", level: 89, hp: 10400, speed: 100, damage: 88, exp: 48, radius: 20 },
  { id: "einbroch_ore_golem", name: "Gólem de Mineral", sprite: "wooden_golem", level: 90, hp: 10400, speed: 100, damage: 88, exp: 48, radius: 20 },
  { id: "einbroch_heater", name: "Calentador de Chatarra", sprite: "steam_goblin", level: 90, hp: 6900, speed: 110, damage: 92, exp: 46, radius: 16 },
  { id: "einbroch_teddy_bear", name: "Osito de Peluche", sprite: "cookie", level: 90, hp: 7600, speed: 122, damage: 81, exp: 42, radius: 17 },
  { id: "einbroch_ungoliant", name: "Ungoliant", sprite: "killer_mantis", level: 89, hp: 5992000, speed: 118, damage: 264, exp: 3348, radius: 32, scale: 1.5, boss: "mini" },
  { id: "einbroch_mine_overseer", name: "Capataz de la Mina", sprite: "steam_goblin", level: 90, hp: 6873100, speed: 110, damage: 277, exp: 3789, radius: 34, scale: 1.6, boss: "mini" },
  { id: "einbroch_rsx_0806", name: "RSX-0806", sprite: "c_tower_manager", level: 90, hp: 13393800, speed: 114, damage: 317, exp: 9164, radius: 44, scale: 1.45, boss: "mvp", lootRolls: 2 },
];

export const EINBROCH_MINE_TRAITS = {
  einbroch_miner: ["demihuman", "neutral", "medium"],
  einbroch_iron_trilobite: ["insect", "earth", "small"],
  einbroch_gas: ["formless", "poison", "small"],
  einbroch_obsidian: ["formless", "earth", "medium"],
  einbroch_ore_golem: ["formless", "earth", "large"],
  einbroch_heater: ["formless", "fire", "medium"],
  einbroch_teddy_bear: ["formless", "neutral", "small"],
  einbroch_ungoliant: ["insect", "poison", "large"],
  einbroch_mine_overseer: ["demihuman", "neutral", "large"],
  einbroch_rsx_0806: ["formless", "neutral", "large"],
};

export const EINBROCH_MINE_STAGE = {
  id: "einbroch_mine", after: "kunlun", tier: 5, gs: 760,
  map: "anthell02", bgm: "biolab_b1", runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  syncWaveStats: true,
  waves: [
    { from: 0, to: 120, pool: ["einbroch_miner", "einbroch_iron_trilobite", "einbroch_gas", "einbroch_obsidian"], perSecond: 1.6, maxAlive: 72 },
    { from: 120, to: 300, pool: ["einbroch_iron_trilobite", "einbroch_gas", "einbroch_obsidian", "einbroch_ore_golem"], perSecond: 2.4, maxAlive: 118 },
    { from: 300, to: 540, pool: ["einbroch_gas", "einbroch_obsidian", "einbroch_ore_golem", "einbroch_heater", "einbroch_teddy_bear"], perSecond: 3.2, maxAlive: 165 },
    { from: 540, to: 840, pool: ["einbroch_obsidian", "einbroch_ore_golem", "einbroch_heater", "einbroch_teddy_bear", "einbroch_miner", "einbroch_obsidian"], perSecond: 4.1, maxAlive: 220 },
    { from: 840, to: 960, pool: ["einbroch_ore_golem", "einbroch_heater", "einbroch_teddy_bear", "einbroch_miner", "einbroch_iron_trilobite"], perSecond: 4.5, maxAlive: 240 },
  ],
  // Final boss enters at 14:00, as requested for the new chapter.
  bosses: [{ t: 300, id: "einbroch_ungoliant" }, { t: 540, id: "einbroch_mine_overseer" }, { t: 840, id: "einbroch_rsx_0806" }],
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 14, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// Tier 5 gear (weapons 95131-95138, armor 95121-95126) rotating as drops.
export const EINBROCH_MINE_GEAR = {
  einbroch_miner: [{ id: 95136, rate: 10 }, { id: 95126, rate: 12 }],
  einbroch_iron_trilobite: [{ id: 95137, rate: 11 }, { id: 95121, rate: 13 }],
  einbroch_gas: [{ id: 95138, rate: 12 }, { id: 95122, rate: 14 }],
  einbroch_obsidian: [{ id: 95131, rate: 13 }, { id: 95123, rate: 15 }],
  einbroch_ore_golem: [{ id: 95132, rate: 14 }, { id: 95124, rate: 10 }],
  einbroch_heater: [{ id: 95133, rate: 15 }, { id: 95125, rate: 11 }],
  einbroch_teddy_bear: [{ id: 95134, rate: 10 }, { id: 95126, rate: 12 }],
  einbroch_ungoliant: [{ id: 95135, rate: 150 }, { id: 95121, rate: 100 }, { id: 95309, rate: 120 }, { id: 95310, rate: 120 }],
  einbroch_mine_overseer: [{ id: 95136, rate: 150 }, { id: 95122, rate: 100 }],
  einbroch_rsx_0806: [{ id: 95135, rate: 250 }, { id: 95137, rate: 200 }, { id: 95123, rate: 150 }],
};

const names = {
  [EINBROCH_MINE_NAME]: ["Einbroch Mine", "艾音貝赫礦坑", "Mina de Einbroch", "アインブロック鉱山"],
  "Galerías profundas": ["Deep Galleries", "礦坑深處", "Galerias Profundas", "鉱山深部"],
  "Minero Poseído": ["Mine Worker", "礦工魔", "Mineiro Possuído", "鉱夫魔"],
  "Trilobite de Hierro": ["Iron Trilobite", "三葉鐵甲蟲", "Trilobita de Ferro", "鉄甲虫"],
  "Gas Venenoso": ["Poison Gas", "廢氣魔", "Gás Venenoso", "廃気魔"],
  "Obsidiana": ["Obsidian", "黑曜石", "Obsidiana", "黒曜石"],
  "Gólem de Mineral": ["Ore Golem", "礦石魔", "Golem de Minério", "鉱石魔"],
  "Calentador de Chatarra": ["Scrap Heater", "廢鐵暖爐", "Aquecedor de Sucata", "廃鉄暖炉"],
  "Osito de Peluche": ["Teddy Bear", "玩偶熊", "Ursinho de Pelúcia", "ぬいぐるみ熊"],
  "Ungoliant": ["Ungoliant", "溫古力安特", "Ungoliant", "ウンゴリアント"],
  "Capataz de la Mina": ["Mine Overseer", "礦坑監工", "Capataz da Mina", "鉱山監督"],
  "RSX-0806": ["RSX-0806", "RSX-0806", "RSX-0806", "RSX-0806"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function einbrochMineText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}
