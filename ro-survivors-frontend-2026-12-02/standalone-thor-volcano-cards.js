// Thor Volcano cards (Chapter 3, stage 8, tier 5). Custom IDs 95271-95278; artwork is
// borrowed from existing cards through the manifest, like the Sphinx cards.
// Effects reuse existing helpers/ext keys, so no new combat hooks are needed.
// Main slot this stage: weapon (twice, including the MVP card).
export const THOR_VOLCANO_UNIQUE_CARDS = Object.freeze([95278]);

export function registerThorVolcanoCards(define, { vit, str, agi, flee, speed, crit, reduction, maxHpPct, extra, text }) {
  define(95271, "thor_volcano_kasa", "weapon", [str(3)]);
  define(95272, "thor_volcano_salamander", "shoes", [speed(.05), agi(1)]);
  define(95273, "thor_volcano_bow_guardian", "accessory", [crit(.03)]);
  define(95274, "thor_volcano_sword_guardian", "armor", [vit(2), maxHpPct(.05)]);
  define(95275, "thor_volcano_byorgue", "garment", [flee(.03)]);
  define(95276, "thor_volcano_byorgue_captain", "headgear", [str(3)]);
  define(95277, "thor_volcano_sword_guardian_lord", "shield", [reduction(.03)]);
  define(95278, "thor_volcano_ifrit", "weapon", [
    extra("physicalMobDamage", () => text(
      "Daño físico a enemigos normales y de élite +15%.", "Physical damage to normal and elite monsters +15%.",
      "對一般怪物及菁英怪物的物理傷害 +15%。小王與 MVP 除外。", "Dano físico contra monstros normais e de elite +15%.",
      "一般・エリートモンスターへの物理ダメージ+15%。ボスを除く。"
    ))(0.15),
  ]);
}
