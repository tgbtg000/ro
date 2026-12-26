export const AMATSU_ID = "amatsu";
export const AMATSU_NAME = "Santuario de Amatsu";

// Chapter 3 stage 4 (after comodo_cave, tier 5, GS 700). Official RO monsters;
// Survivors gameplay unchanged. Variants borrow existing sprites (sprite field),
// terrain/BGM reuse gl_knt01/louyang packs until native maps are imported.
export const AMATSU_MONSTERS = [
  { id: "amatsu_miyabi", name: "Muñeca Miyabi", sprite: "marionette", level: 84, hp: 5500, speed: 110, damage: 73, exp: 37, radius: 16 },
  { id: "amatsu_firelock", name: "Mosquetero Esqueleto", sprite: "skel_archer", level: 85, hp: 6000, speed: 122, damage: 65, exp: 34, radius: 17, undead: true },
  { id: "amatsu_shinobi", name: "Shinobi", sprite: "hyegun", level: 86, hp: 4800, speed: 158, damage: 59, exp: 31, radius: 15 },
  { id: "amatsu_paper", name: "Papel Poseído", sprite: "the_paper", level: 87, hp: 4800, speed: 158, damage: 59, exp: 31, radius: 15 },
  { id: "amatsu_hitodama", name: "Hitodama", sprite: "whisper", level: 88, hp: 4400, speed: 145, damage: 56, exp: 28, radius: 14 },
  { id: "amatsu_tengu", name: "Tengu", sprite: "deviruchi", level: 87, hp: 4776800, speed: 118, damage: 211, exp: 2669, radius: 32, scale: 1.5, boss: "mini" },
  { id: "amatsu_shinobi_master", name: "Maestro Shinobi", sprite: "hyegun", level: 88, hp: 5479200, speed: 110, damage: 221, exp: 3021, radius: 34, scale: 1.6, boss: "mini" },
  { id: "amatsu_samurai_specter", name: "Espectro Samurái", sprite: "abysmal_knight", level: 88, hp: 10677500, speed: 114, damage: 253, exp: 7306, radius: 44, scale: 1.45, boss: "mvp", lootRolls: 2 },
];

export const AMATSU_TRAITS = {
  amatsu_miyabi: ["demon", "neutral", "small"],
  amatsu_firelock: ["undead", "fire", "medium"],
  amatsu_shinobi: ["demihuman", "shadow", "medium"],
  amatsu_paper: ["formless", "neutral", "small"],
  amatsu_hitodama: ["formless", "fire", "small"],
  amatsu_tengu: ["demon", "neutral", "medium"],
  amatsu_shinobi_master: ["demihuman", "shadow", "medium"],
  amatsu_samurai_specter: ["demihuman", "shadow", "large"],
};

export const AMATSU_STAGE = {
  id: "amatsu", after: "comodo_cave", tier: 5, gs: 700,
  map: "gl_knt01", bgm: "louyang", runLength: 960, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  syncWaveStats: true,
  waves: [
    { from: 0, to: 120, pool: ["amatsu_miyabi", "amatsu_firelock", "amatsu_shinobi", "amatsu_paper"], perSecond: 1.6, maxAlive: 72 },
    { from: 120, to: 300, pool: ["amatsu_firelock", "amatsu_shinobi", "amatsu_paper", "amatsu_hitodama"], perSecond: 2.4, maxAlive: 118 },
    { from: 300, to: 540, pool: ["amatsu_shinobi", "amatsu_paper", "amatsu_hitodama", "amatsu_miyabi", "amatsu_firelock"], perSecond: 3.2, maxAlive: 165 },
    { from: 540, to: 840, pool: ["amatsu_paper", "amatsu_hitodama", "amatsu_miyabi", "amatsu_firelock", "amatsu_shinobi", "amatsu_paper"], perSecond: 4.1, maxAlive: 220 },
    { from: 840, to: 960, pool: ["amatsu_hitodama", "amatsu_miyabi", "amatsu_firelock", "amatsu_shinobi", "amatsu_paper"], perSecond: 4.5, maxAlive: 240 },
  ],
  // Final boss enters at 14:00, as requested for the new chapter.
  bosses: [{ t: 300, id: "amatsu_tengu" }, { t: 540, id: "amatsu_shinobi_master" }, { t: 840, id: "amatsu_samurai_specter" }],
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 12, hpMult: 1.21 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

// Tier 5 gear (weapons 95131-95138, armor 95121-95126) rotating as drops.
export const AMATSU_GEAR = {
  amatsu_miyabi: [{ id: 95134, rate: 10 }, { id: 95124, rate: 12 }],
  amatsu_firelock: [{ id: 95135, rate: 11 }, { id: 95125, rate: 13 }],
  amatsu_shinobi: [{ id: 95136, rate: 12 }, { id: 95126, rate: 14 }],
  amatsu_paper: [{ id: 95137, rate: 13 }, { id: 95121, rate: 15 }],
  amatsu_hitodama: [{ id: 95138, rate: 14 }, { id: 95122, rate: 10 }],
  amatsu_tengu: [{ id: 95131, rate: 150 }, { id: 95123, rate: 100 }, { id: 95305, rate: 120 }, { id: 95306, rate: 120 }, { id: 95323, rate: 120 }],
  amatsu_shinobi_master: [{ id: 95132, rate: 150 }, { id: 95124, rate: 100 }],
  amatsu_samurai_specter: [{ id: 95133, rate: 250 }, { id: 95133, rate: 200 }, { id: 95125, rate: 150 }],
};

const names = {
  [AMATSU_NAME]: ["Amatsu Shrine", "天津地下神社", "Santuário de Amatsu", "アマツ地下神社"],
  "Santuario subterráneo": ["Underground Shrine", "地下神社", "Santuário Subterrâneo", "地下神社"],
  "Muñeca Miyabi": ["Miyabi Doll", "米雅畢", "Boneca Miyabi", "ミヤビ人形"],
  "Mosquetero Esqueleto": ["Firelock Soldier", "武士火槍兵", "Mosqueteiro Esqueleto", "火縄銃兵"],
  "Shinobi": ["Shinobi", "火忍西怒畢", "Shinobi", "シノビ"],
  "Papel Poseído": ["The Paper", "紙妖", "Papel Possuído", "からかさ"],
  "Hitodama": ["Hitodama", "鬼火", "Hitodama", "人魂"],
  "Tengu": ["Tengu", "天狗", "Tengu", "天狗"],
  "Maestro Shinobi": ["Shinobi Master", "忍者頭目", "Mestre Shinobi", "シノビ頭領"],
  "Espectro Samurái": ["Samurai Specter", "怨靈武士", "Espectro Samurai", "怨霊武士"],
};
const languages = { en: 0, "zh-TW": 1, "pt-BR": 2, ja: 3 };
export function amatsuText(lang, key) {
  return Object.hasOwn(names, key) ? names[key][languages[lang]] : undefined;
}
