// Comodo Cave cards (Chapter 3). Custom IDs 95211-95218; slots follow official RO compound_on.
// Artwork borrowed from existing cards through the manifest. Effects reuse
// existing helpers/ext keys, so no new combat hooks are needed.
export const COMODO_CAVE_UNIQUE_CARDS = Object.freeze([95218]);

export function registerComodoCaveCards(define, { vit, str, int, flee, speed, cast, reduction, maxHpPct, zeny, extra, text }) {
  define(95211, "comodo_medusa", "shield", [vit(2), reduction(.02)]);
  define(95212, "comodo_megalith", "shield", [reduction(.03)]);
  define(95213, "comodo_stalactic_golem", "headgear", [vit(3)]);
  define(95214, "comodo_nereid", "accessory", [flee(.03), cast(.03)]);
  define(95215, "comodo_tri_joint", "weapon", [speed(.05)]);
  define(95216, "comodo_sea_otter_skel", "accessory", [extra("physicalMobDamage", () => text(
      "Daño físico a enemigos normales y de élite +15%.", "Physical damage to normal and elite monsters +15%.",
      "對一般怪物及菁英怪物的物理傷害 +15%。小王與 MVP 除外。", "Dano físico contra monstros normais e de elite +15%.", "一般・エリートモンスターへの物理ダメージ+15%。ボスを除く。"
    ))(.15)]);
  define(95217, "comodo_medusa_queen", "shield", [int(3)]);
  define(95218, "comodo_tao_gunka", "armor", [vit(3), extra("clockGuard", () => text(
      "Si un golpe costaría al menos el 20% de tus PS máximos, reduce su daño un 40%. Recarga de 8 s.", "Reduces hits worth at least 20% of max HP by 40%. 8s cooldown.",
      "單次傷害達最大 HP 的 20% 時，該次減傷 40%。冷卻 8 秒。", "Reduz em 40% golpes de pelo menos 20% do HP máximo. Recarga de 8 s.", "最大HPの20%以上の攻撃ダメージを40%軽減。再使用まで8秒。"
    ))(.40)]);
}
