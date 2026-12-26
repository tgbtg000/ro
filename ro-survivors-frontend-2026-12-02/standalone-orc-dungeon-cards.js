// Orc Dungeon cards (Chapter 3). Custom IDs 95201-95208; slots follow official RO compound_on.
// Artwork borrowed from existing cards through the manifest. Effects reuse
// existing helpers/ext keys, so no new combat hooks are needed.
export const ORC_DUNGEON_UNIQUE_CARDS = Object.freeze([95208]);

export function registerOrcDungeonCards(define, { vit, str, int, flee, speed, cast, reduction, maxHpPct, zeny, extra, text }) {
  define(95201, "orc_dungeon_zombie", "garment", [str(2)]);
  define(95202, "orc_dungeon_skeleton", "weapon", [vit(2), maxHpPct(.05)]);
  define(95203, "orc_dungeon_zenorc", "weapon", [reduction(.03)]);
  define(95204, "orc_dungeon_drainliar", "weapon", [flee(.03)]);
  define(95205, "orc_dungeon_steel_chonchon", "armor", [speed(.05)]);
  define(95206, "orc_dungeon_lady", "weapon", [str(2), vit(1)]);
  define(95207, "orc_dungeon_hero", "headgear", [extra("physicalMobDamage", () => text(
      "Daño físico a enemigos normales y de élite +15%.", "Physical damage to normal and elite monsters +15%.",
      "對一般怪物及菁英怪物的物理傷害 +15%。小王與 MVP 除外。", "Dano físico contra monstros normais e de elite +15%.", "一般・エリートモンスターへの物理ダメージ+15%。ボスを除く。"
    ))(.15)]);
  define(95208, "orc_dungeon_lord", "armor", [str(3), extra("physicalMobDamage", () => text(
      "Daño físico a enemigos normales y de élite +15%.", "Physical damage to normal and elite monsters +15%.",
      "對一般怪物及菁英怪物的物理傷害 +15%。小王與 MVP 除外。", "Dano físico contra monstros normais e de elite +15%.", "一般・エリートモンスターへの物理ダメージ+15%。ボスを除く。"
    ))(.15)]);
}
