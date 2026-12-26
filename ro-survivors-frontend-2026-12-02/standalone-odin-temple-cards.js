// Odin Temple cards (Chapter 3, stage 10, tier 5). Custom IDs 95291-95298; artwork is
// borrowed from existing cards through the manifest, like the Sphinx cards.
// Effects reuse existing helpers/ext keys, so no new combat hooks are needed.
// Slots follow official RO card compound_on.
export const ODIN_TEMPLE_UNIQUE_CARDS = Object.freeze([95298]);

export function registerOdinTempleCards(define, { vit, str, agi, int, flee, speed, crit, reduction, maxHpPct, extra, text }) {
  define(95291, "odin_temple_plasma", "accessory", [crit(.02), agi(1)]);
  define(95292, "odin_temple_plasma_red", "accessory", [str(2), crit(.02)]);
  define(95293, "odin_temple_skogul", "garment", [flee(.03)]);
  define(95294, "odin_temple_frus", "garment", [int(3)]);
  define(95295, "odin_temple_skeggiold", "weapon", [reduction(.03)]);
  define(95296, "odin_temple_skeggiold_elder", "weapon", [vit(2), maxHpPct(.05)]);
  define(95297, "odin_temple_valkyrie", "armor", [speed(.05)]);
  define(95298, "odin_temple_randgris", "weapon", [
    extra("magicBossDamage", () => text(
      "Daño mágico a minijefes y MVP +15%.", "Magic damage to minibosses and MVPs +15%.",
      "對小王與 MVP 的魔法傷害 +15%。", "Dano mágico contra minichefes e MVPs +15%.",
      "中ボスとMVPへの魔法ダメージ+15%。"
    ))(0.15),
  ]);
}
