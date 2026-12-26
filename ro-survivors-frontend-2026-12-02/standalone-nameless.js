export const NAMELESS_ID = "nameless";
export const NAMELESS_NAME = "Monasterio de la Isla sin Nombre";
export const NAMELESS_GEAR_SCORE = 880; // recommended gear score, levels 108-112

// Chapter 3, stage 9 (tier 5). Monsters, gear and cards are taken from the
// official Nameless Island Monastery; the Survivors gameplay is unchanged. Terrain and BGM
// reuse the gl_chyard/glast_heim pack until a native map is imported.
// Variants borrow existing sprites, like the Snow Festival monsters.
export const NAMELESS_MONSTERS = [
  { id: "nameless_ragged_zombie", name: "Ragged Zombie", sprite: "zombie", level: 108, hp: 9400, speed: 88, damage: 106, exp: 54, radius: 18, undead: true },
  { id: "nameless_zombie_slaughter", name: "Zombie Slaughter", sprite: "ghoul", level: 109, hp: 11400, speed: 104, damage: 116, exp: 59, radius: 19, undead: true },
  { id: "nameless_hellhound", name: "Hellhound", sprite: "matyr", level: 109, hp: 10400, speed: 160, damage: 114, exp: 59, radius: 17 },
  { id: "nameless_flame_skull", name: "Flame Skull", sprite: "whisper", level: 110, hp: 10900, speed: 146, damage: 124, exp: 64, radius: 16, undead: true },
  { id: "nameless_banshee", name: "Banshee", sprite: "whisper_boss", level: 111, hp: 13900, speed: 138, damage: 131, exp: 69, radius: 19 },
  { id: "nameless_necromancer", name: "Necromancer", sprite: "elder", level: 112, hp: 8913500, speed: 120, damage: 381, exp: 4952, radius: 31, scale: 1.5, undead: true, boss: "mini" },
  { id: "nameless_fallen_bishop", name: "Fallen Bishop Hibram", sprite: "npc_bishop", level: 112, hp: 10399000, speed: 118, damage: 396, exp: 5447, radius: 33, scale: 1.5, boss: "mini" },
  { id: "nameless_beelzebub", name: "Beelzebub", sprite: "hunter_fly", level: 112, hp: 20798100, speed: 140, damage: 480, exp: 14856, radius: 44, scale: 2.4, boss: "mvp", lootRolls: 2 },
];

export const NAMELESS_TRAITS = {
  nameless_ragged_zombie: ["undead", "undead", "medium"],
  nameless_zombie_slaughter: ["undead", "undead", "medium"],
  nameless_hellhound: ["demon", "shadow", "medium"],
  nameless_flame_skull: ["undead", "fire", "small"],
  nameless_banshee: ["demon", "shadow", "medium"],
  nameless_necromancer: ["undead", "shadow", "large"],
  nameless_fallen_bishop: ["demon", "shadow", "large"],
  nameless_beelzebub: ["demon", "shadow", "large"],
};

export const NAMELESS_STAGE = {
  map: "gl_chyard", bgm: "glast_heim", runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  syncWaveStats: true,
  waves: [
    { from: 0, to: 120, pool: ["nameless_ragged_zombie", "nameless_zombie_slaughter", "nameless_hellhound"], perSecond: 1.6, maxAlive: 72 },
    { from: 120, to: 300, pool: ["nameless_zombie_slaughter", "nameless_hellhound", "nameless_flame_skull", "nameless_ragged_zombie"], perSecond: 2.4, maxAlive: 118 },
    { from: 300, to: 540, pool: ["nameless_hellhound", "nameless_flame_skull", "nameless_banshee", "nameless_zombie_slaughter"], perSecond: 3.2, maxAlive: 165 },
    { from: 540, to: 840, pool: ["nameless_flame_skull", "nameless_banshee", "nameless_hellhound", "nameless_flame_skull", "nameless_zombie_slaughter"], perSecond: 4.1, maxAlive: 220 },
    { from: 840, to: 960, pool: ["nameless_banshee", "nameless_flame_skull", "nameless_hellhound", "nameless_ragged_zombie"], perSecond: 4.5, maxAlive: 240 },
  ],
  // Final boss enters at 14:00, as requested for the new chapter.
  bosses: [{ t: 300, id: "nameless_necromancer" }, { t: 540, id: "nameless_fallen_bishop" }, { t: 840, id: "nameless_beelzebub" }],
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 18, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// Tier 5 gear drops: weapons 95131-95138 / armor 95121-95126, rotating by stage.
export const NAMELESS_GEAR = {
  nameless_ragged_zombie: [{ id: 95134, rate: 12 }, { id: 95124, rate: 8 }],
  nameless_zombie_slaughter: [{ id: 95135, rate: 14 }, { id: 95125, rate: 10 }],
  nameless_hellhound: [{ id: 95136, rate: 16 }, { id: 95126, rate: 12 }],
  nameless_flame_skull: [{ id: 95137, rate: 18 }, { id: 95121, rate: 14 }],
  nameless_banshee: [{ id: 95138, rate: 20 }, { id: 95122, rate: 16 }],
  nameless_necromancer: [{ id: 95131, rate: 150 }, { id: 95123, rate: 100 }, { id: 95317, rate: 120 }, { id: 95318, rate: 120 }],
  nameless_fallen_bishop: [{ id: 95132, rate: 150 }, { id: 95124, rate: 100 }],
  nameless_beelzebub: [{ id: 95133, rate: 250 }, { id: 95125, rate: 200 }, { id: 95136, rate: 150 }],
};

const names = {
  [NAMELESS_NAME]: ["Nameless Island Monastery", "名無島修道院", "Mosteiro da Ilha Sem Nome", "名もなき島の修道院"],
  "Cripta del monasterio": ["Monastery Crypt", "修道院地下墓穴", "Cripta do Mosteiro", "修道院の地下墓地"],
  "Ragged Zombie": ["Ragged Zombie", "破爛腐屍", "Zumbi Esfarrapado", "ラギッドゾンビ"],
  "Zombie Slaughter": ["Zombie Slaughter", "屠殺腐屍", "Zumbi Carniceiro", "ゾンビスローター"],
  "Hellhound": ["Hellhound", "地獄犬", "Cão Infernal", "ヘルハウンド"],
  "Flame Skull": ["Flame Skull", "火焰骷髏", "Crânio Flamejante", "フレイムスカル"],
  "Banshee": ["Banshee", "女妖", "Banshee", "バンシー"],
  "Necromancer": ["Necromancer", "行妖術者", "Necromante", "ネクロマンサー"],
  "Fallen Bishop Hibram": ["Fallen Bishop Hibram", "墮落大神官悉潘", "Bispo Caído Hibram", "堕ちた大神官ヒバム"],
  "Beelzebub": ["Beelzebub", "別西卜", "Belzebu", "ベルゼブブ"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function namelessText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}
