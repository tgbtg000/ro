// Rachel Ice Cave cards (Chapter 3, stage 7, tier 5). Custom IDs 95261-95268; artwork is
// borrowed from existing cards through the manifest, like the Sphinx cards.
// Effects reuse existing helpers/ext keys, so no new combat hooks are needed.
// Main slot this stage: accessory (twice, including the MVP card).
export const ICE_CAVE_UNIQUE_CARDS = Object.freeze([95268]);

export function registerIceCaveCards(define, { vit, int, flee, speed, crit, cast, reduction, maxHpPct, extra, text }) {
  define(95261, "ice_cave_siroma", "shoes", [speed(.05)]);
  define(95262, "ice_cave_snowier", "garment", [flee(.03), maxHpPct(.03)]);
  define(95263, "ice_cave_iceicle", "accessory", [crit(.03)]);
  define(95264, "ice_cave_gazeti", "weapon", [int(3)]);
  define(95265, "ice_cave_ice_titan", "armor", [vit(2), reduction(.02)]);
  define(95266, "ice_cave_gazeti_elder", "headgear", [int(3), cast(.05)]);
  define(95267, "ice_cave_ice_titan_king", "shield", [reduction(.03)]);
  define(95268, "ice_cave_ktullanux", "accessory", [
    extra("magicBossDamage", () => text(
      "Daño mágico a minijefes y MVP +15%.", "Magic damage to minibosses and MVPs +15%.",
      "對小王與 MVP 的魔法傷害 +15%。", "Dano mágico contra minichefes e MVPs +15%.",
      "中ボスとMVPへの魔法ダメージ+15%。"
    ))(0.15),
  ]);
}
