// Einbroch Mine cards (Chapter 3). Custom IDs 95241-95248; slots follow official RO compound_on.
// Artwork borrowed from existing cards through the manifest. Effects reuse
// existing helpers/ext keys, so no new combat hooks are needed.
export const EINBROCH_MINE_UNIQUE_CARDS = Object.freeze([95248]);

export function registerEinbrochMineCards(define, { vit, str, int, flee, speed, cast, reduction, maxHpPct, zeny, extra, text }) {
  define(95241, "einbroch_miner", "armor", [speed(.05), str(1)]);
  define(95242, "einbroch_iron_trilobite", "armor", [vit(3)]);
  define(95243, "einbroch_gas", "garment", [flee(.03), zeny(.15)]);
  define(95244, "einbroch_obsidian", "armor", [reduction(.03)]);
  define(95245, "einbroch_ore_golem", "armor", [str(3)]);
  define(95246, "einbroch_teddy_bear", "shield", [vit(2), extra("alarmHp", () => text(
      "+5% de PS máximos", "Max HP +5%",
      "最大 HP +5%", "HP máximo +5%", "最大HP+5%"
    ))(.05)]);
  define(95247, "einbroch_ungoliant", "headgear", [speed(.06), flee(.02)]);
  define(95248, "einbroch_rsx_0806", "armor", [speed(.08), vit(2), extra("alarmHp", () => text(
      "+5% de PS máximos", "Max HP +5%",
      "最大 HP +5%", "HP máximo +5%", "最大HP+5%"
    ))(.05)]);
}
