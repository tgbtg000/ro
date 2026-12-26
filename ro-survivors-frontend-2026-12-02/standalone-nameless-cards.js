// Nameless Island Monastery cards (Chapter 3, stage 9, tier 5). Custom IDs 95281-95288; artwork is
// borrowed from existing cards through the manifest, like the Sphinx cards.
// Effects reuse existing helpers/ext keys, so no new combat hooks are needed.
// Main slot this stage: armor (twice, including the MVP card).
export const NAMELESS_UNIQUE_CARDS = Object.freeze([95288]);

export function registerNamelessCards(define, { vit, str, int, flee, speed, crit, reduction, maxHpPct, extra, text }) {
  define(95281, "nameless_ragged_zombie", "armor", [vit(2), maxHpPct(.05)]);
  define(95282, "nameless_zombie_slaughter", "shoes", [speed(.05)]);
  define(95283, "nameless_hellhound", "accessory", [crit(.03)]);
  define(95284, "nameless_flame_skull", "weapon", [str(2), crit(.02)]);
  define(95285, "nameless_banshee", "garment", [flee(.03)]);
  define(95286, "nameless_necromancer", "headgear", [int(3)]);
  define(95287, "nameless_fallen_bishop", "shield", [reduction(.03)]);
  define(95288, "nameless_beelzebub", "armor", [
    extra("timeholderMatk", () => text(
      "MATK +15%. Al atacar con magia, detiene a los monstruos normales cercanos durante 1,5 s. Recarga de 10 s.", "MATK +15%. Magic attacks stop nearby normal monsters for 1.5 seconds. 10-second cooldown.",
      "MATK +15%。使用魔法攻擊時，使附近的一般及菁英怪物暫停 1.5 秒。冷卻時間 10 秒。", "MATK +15%. Ataques mágicos paralisam monstros normais próximos por 1,5 s. Recarga de 10 s.",
      "MATK+15%。魔法攻撃時、付近の一般モンスターを1.5秒間停止させる。再使用まで10秒。"
    ))(0.15),
  ]);
}
