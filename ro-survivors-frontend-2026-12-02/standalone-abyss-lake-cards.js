// Abyss Lake cards (Chapter 3, stage 6, tier 5). Custom IDs 95251-95258; artwork is
// borrowed from existing cards through the manifest, like the Sphinx cards.
// Effects reuse existing helpers/ext keys, so no new combat hooks are needed.
// Main slot this stage: headgear (twice, including the MVP card).
export const ABYSS_LAKE_UNIQUE_CARDS = Object.freeze([95258]);

export function registerAbyssLakeCards(define, { vit, str, agi, flee, speed, crit, reduction, maxHpPct, zeny, extra, text }) {
  define(95251, "abyss_lake_dragon_egg", "armor", [vit(2), maxHpPct(.05)]);
  define(95252, "abyss_lake_novus", "shoes", [speed(.05)]);
  define(95253, "abyss_lake_acidus", "headgear", [agi(3)]);
  define(95254, "abyss_lake_ferus_gray", "garment", [flee(.03)]);
  define(95255, "abyss_lake_mimic", "accessory", [zeny(.15), crit(.02)]);
  define(95256, "abyss_lake_ferus_red", "weapon", [str(3)]);
  define(95257, "abyss_lake_hydrolancer", "shield", [reduction(.03)]);
  define(95258, "abyss_lake_detale", "headgear", [
    extra("timeholderMatk", () => text(
      "MATK +15%. Al atacar con magia, detiene a los monstruos normales cercanos durante 1,5 s. Recarga de 10 s.", "MATK +15%. Magic attacks stop nearby normal monsters for 1.5 seconds. 10-second cooldown.",
      "MATK +15%。使用魔法攻擊時，使附近的一般及菁英怪物暫停 1.5 秒。冷卻時間 10 秒。", "MATK +15%. Ataques mágicos paralisam monstros normais próximos por 1,5 s. Recarga de 10 s.",
      "MATK+15%。魔法攻撃時、付近の一般モンスターを1.5秒間停止させる。再使用まで10秒。"
    ))(0.15),
  ]);
}
