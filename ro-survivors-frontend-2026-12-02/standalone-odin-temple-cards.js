// Odin Temple cards (Chapter 3, stage 10, tier 5). Custom IDs 95291-95298; artwork is
// borrowed from existing cards through the manifest, like the Sphinx cards.
// Effects reuse existing helpers/ext keys, so no new combat hooks are needed.
// Main slot this stage: shield (twice, including the MVP card).
export const ODIN_TEMPLE_UNIQUE_CARDS = Object.freeze([95298]);

export function registerOdinTempleCards(define, { vit, str, agi, int, flee, speed, crit, reduction, maxHpPct, extra, text }) {
  define(95291, "odin_temple_plasma", "accessory", [crit(.02), agi(1)]);
  define(95292, "odin_temple_plasma_red", "weapon", [str(2), crit(.02)]);
  define(95293, "odin_temple_skogul", "garment", [flee(.03)]);
  define(95294, "odin_temple_frus", "headgear", [int(3)]);
  define(95295, "odin_temple_skeggiold", "shield", [reduction(.03)]);
  define(95296, "odin_temple_skeggiold_elder", "armor", [vit(2), maxHpPct(.05)]);
  define(95297, "odin_temple_valkyrie", "shoes", [speed(.05)]);
  define(95298, "odin_temple_randgris", "shield", [
    extra("magicBossDamage", () => text(
      "Daño mágico a minijefes y MVP +15%.", "Magic damage to minibosses and MVPs +15%.",
      "對小王與 MVP 的魔法傷害 +15%。", "Dano mágico contra minichefes e MVPs +15%.",
      "中ボスとMVPへの魔法ダメージ+15%。"
    ))(0.15),
  ]);
}
