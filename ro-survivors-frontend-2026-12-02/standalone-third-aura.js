// Third-job appearance distinction until native third-job bodies exist:
// the advanced body stays, with a per-job ground aura and a light body tint.
// Pure rendering; nothing here is saved.
export const THIRD_AURA_COLORS = Object.freeze({
  rune_knight: 0x4da6ff,      // 盧恩騎士：冰藍
  royal_guard: 0xffc933,      // 皇家衛士：金
  warlock: 0x9b4dff,          // 咒術士：紫
  sorcerer: 0x2fd4a7,         // 元素使：青綠
  ranger: 0x57c84d,           // 遊俠：綠
  minstrel: 0xff9a3d,         // 宮廷樂師：橙金
  wanderer: 0xff6fb5,         // 漫遊舞者：粉
  arch_bishop: 0xffe9a8,      // 大主教：白金
  sura: 0xff5a3c,             // 修羅：紅橙
  guillotine_cross: 0xc81e3a, // 十字斬首者：深紅
  shadow_chaser: 0x8a7fd6,    // 暗影追蹤者：灰紫
  mechanic: 0x5b7a99,         // 機械工匠：鋼藍灰
  genetic: 0xa8c832,          // 基因學者：黃綠
});

export function thirdAuraColor(thirdJob) {
  return typeof thirdJob === "string" ? THIRD_AURA_COLORS[thirdJob] : undefined;
}

// Light tint: mostly white so the original body art stays readable.
export function thirdBodyTint(thirdJob) {
  const color = thirdAuraColor(thirdJob);
  if (color === undefined) return undefined;
  const mix = (channel) => Math.round(255 * 0.72 + channel * 0.28);
  return (mix((color >> 16) & 255) << 16) | (mix((color >> 8) & 255) << 8) | mix(color & 255);
}
