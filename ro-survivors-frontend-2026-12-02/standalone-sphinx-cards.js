// Sphinx cards (Chapter 3). Custom IDs 95111-95118; artwork is borrowed
// from existing cards through the manifest, like the Snow Festival cards.
// Effects reuse existing helpers/ext keys, so no new combat hooks are needed.
export const SPHINX_UNIQUE_CARDS = Object.freeze([95118]);

export function registerSphinxCards(define, { vit, str, flee, speed, reduction, maxHpPct, zeny, extra, text }) {
  define(95111, "zerom", "accessory", [
    extra("physicalMobDamage", () => text(
      "Daño físico a enemigos normales y de élite +15%.", "Physical damage to normal and elite monsters +15%.",
      "對一般怪物及菁英怪物的物理傷害 +15%。小王與 MVP 除外。", "Dano físico contra monstros normais e de elite +15%.",
      "一般・エリートモンスターへの物理ダメージ+15%。ボスを除く。"
    ))(.15),
  ]);
  define(95112, "requiem", "weapon", [vit(2), maxHpPct(.05)]);
  define(95113, "sphinx_matyr", "shoes", [speed(.05)]);
  define(95114, "sphinx_mimic", "accessory", [flee(.03), zeny(.15)]);
  define(95115, "pasana", "armor", [reduction(.03)]);
  define(95116, "minorous", "weapon", [str(3)]);
  define(95117, "anubis", "shield", [
    extra("magicBossDamage", () => text(
      "Daño mágico a minijefes y MVP +15%.", "Magic damage to minibosses and MVPs +15%.",
      "對小王與 MVP 的魔法傷害 +15%。", "Dano mágico contra minichefes e MVPs +15%.", "中ボスとMVPへの魔法ダメージ+15%。"
    ))(.15),
  ]);
  define(95118, "pharaoh", "headgear", [
    extra("timeholderMatk", () => text(
      "MATK +15%. Al atacar con magia, detiene a los monstruos normales cercanos durante 1,5 s. Recarga de 10 s.",
      "MATK +15%. Magic attacks stop nearby normal monsters for 1.5 seconds. 10-second cooldown.",
      "MATK +15%。使用魔法攻擊時，使附近的一般及菁英怪物暫停 1.5 秒。冷卻時間 10 秒。",
      "MATK +15%. Ataques mágicos paralisam monstros normais próximos por 1,5 s. Recarga de 10 s.",
      "MATK+15%。魔法攻撃時、付近の一般モンスターを1.5秒間停止させる。再使用まで10秒。"
    ))(.15),
  ]);
}
