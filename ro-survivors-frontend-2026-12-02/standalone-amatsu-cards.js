// Amatsu Shrine cards (Chapter 3). Custom IDs 95221-95228; slots follow official RO compound_on.
// Artwork borrowed from existing cards through the manifest. Effects reuse
// existing helpers/ext keys, so no new combat hooks are needed.
export const AMATSU_UNIQUE_CARDS = Object.freeze([95228]);

export function registerAmatsuCards(define, { vit, str, int, flee, speed, cast, reduction, maxHpPct, zeny, extra, text }) {
  define(95221, "amatsu_miyabi", "shoes", [reduction(.03), int(1)]);
  define(95222, "amatsu_firelock", "shoes", [extra("physicalMobDamage", () => text(
      "Daño físico a enemigos normales y de élite +15%.", "Physical damage to normal and elite monsters +15%.",
      "對一般怪物及菁英怪物的物理傷害 +15%。小王與 MVP 除外。", "Dano físico contra monstros normais e de elite +15%.", "一般・エリートモンスターへの物理ダメージ+15%。ボスを除く。"
    ))(.15)]);
  define(95223, "amatsu_shinobi", "accessory", [flee(.04)]);
  define(95224, "amatsu_paper", "accessory", [speed(.05), flee(.02)]);
  define(95225, "amatsu_hitodama", "headgear", [int(2), cast(.03)]);
  define(95226, "amatsu_tengu", "accessory", [vit(2), maxHpPct(.05)]);
  define(95227, "amatsu_shinobi_master", "accessory", [reduction(.04)]);
  define(95228, "amatsu_samurai_specter", "weapon", [reduction(.05), maxHpPct(.05)]);
}
