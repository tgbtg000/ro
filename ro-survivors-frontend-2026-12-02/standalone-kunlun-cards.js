// Kunlun Cave cards (Chapter 3). Custom IDs 95231-95238; slots follow official RO compound_on.
// Artwork borrowed from existing cards through the manifest. Effects reuse
// existing helpers/ext keys, so no new combat hooks are needed.
export const KUNLUN_UNIQUE_CARDS = Object.freeze([95238]);

export function registerKunlunCards(define, { vit, str, int, flee, speed, cast, reduction, maxHpPct, zeny, extra, text }) {
  define(95231, "kunlun_blood_butterfly", "accessory", [flee(.04)]);
  define(95232, "kunlun_peach_tree", "armor", [vit(3)]);
  define(95233, "kunlun_zipper_bear", "weapon", [str(3)]);
  define(95234, "kunlun_evil_cloud", "accessory", [int(3), cast(.03)]);
  define(95235, "kunlun_leopard", "headgear", [speed(.06)]);
  define(95236, "kunlun_fairy", "headgear", [reduction(.03), cast(.03)]);
  define(95237, "kunlun_evil_cloud_elder", "accessory", [extra("punkSpeed", () => text(
      "Al esquivar, velocidad de movimiento +20% durante 2 s. Recarga de 6 s.", "Dodging grants 20% movement speed for 2s. 6s cooldown.",
      "成功迴避時，移動速度 +20%，持續 2 秒。冷卻 6 秒。", "Ao esquivar, velocidade de movimento +20% por 2 s. Recarga de 6 s.", "回避時、2秒間移動速度+20%。再使用まで6秒。"
    ))(.20)]);
  define(95238, "gon_snake_lord", "headgear", [flee(.05), extra("punkSpeed", () => text(
      "Al esquivar, velocidad de movimiento +20% durante 2 s. Recarga de 6 s.", "Dodging grants 20% movement speed for 2s. 6s cooldown.",
      "成功迴避時，移動速度 +20%，持續 2 秒。冷卻 6 秒。", "Ao esquivar, velocidade de movimento +20% por 2 s. Recarga de 6 s.", "回避時、2秒間移動速度+20%。再使用まで6秒。"
    ))(.20)]);
}
