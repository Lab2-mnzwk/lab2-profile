/** 補助文字・リンクのコントラスト比の下限。通常の基準 4.5 より低い。濃く染まり切った所に限る。意図的な設定。 */
export const LIM = 3.5;

export const DYE_DEFAULTS = {
  rate: 1,
  target: 1,
  size: 1,
  vary: 2,
  wob: 2,
  wetk: 1,
  lim: LIM,
  sat: 0.3,
  hue: 25,
  acc: 0.08,
  rim: 0.7,
  single: 0.55,
  mura: 0.75,
  grow: 3,
  spl: true,
} as const;

/** 最も染まった色の基準。ライト / ダーク。 */
export const DEEP = {
  light: [176, 92, 92],
  dark: [14, 6, 7],
} as const;

/** 差し色。色相の角度と、鮮やかさの倍率。 */
export const ACC = [
  [48, 0.9],
  [62, 0.9],
  [128, 0.55],
  [150, 0.55],
] as const;

/** 濡れた度合いを記録する格子の一辺（px）。 */
export const CELL = 12;

/** この濃さ以上を、染まったマスとして数える。 */
export const WET_AT = 0.4;

/** 基準の出現率。rate × この値 粒/秒/100万px²。 */
export const SPAWN_PER_MILLION_PX = 11;
