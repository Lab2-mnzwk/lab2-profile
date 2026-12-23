/** 補助文字・リンクのコントラスト比の下限。染みの縁も含む。通常の基準 4.5 より低い。濃く染まり切った所に限る。意図的な設定。 */
export const LIM = 3.5;

export const DYE_DEFAULTS = {
  rate: 1,
  target: 1,
  size: 1.3,
  vary: 2,
  wob: 2,
  wetk: 1,
  lim: LIM,
  acc: 0.16,
  rim: 0.7,
  single: 0.55,
  mura: 0.75,
  grow: 3,
  spl: false,
  /** 縁のぼかし。小さいほど縁が鋭い。 */
  soft: 0.85,
  /** OKLCH 色相ゆらぎ幅（度）。負＝紫紅（蘇芳・葡萄茶）側、正＝茜・弁柄側。 */
  hueNeg: 16,
  huePos: 14,
} as const;

/** 最も染まった色の OKLCH 基準 [L, C, h]。ライトは深い紅梅・臙脂、ダークは漆黒から滲み出す暗紅。 */
export const DEEP_OKLCH = {
  light: [0.56, 0.145, 16] as const,
  dark: [0.35, 0.13, 16] as const,
} as const;

/** 差し色（OKLCH 色相ずれ度と彩度倍率）。黄緑系へ濁らない蘇芳（-22°）と茜（+18°）。 */
export const ACC = [
  [-22, 0.92],
  [18, 0.95],
] as const;

/** 濡れた度合いを記録する格子の一辺（px）。 */
export const CELL = 12;

/** この濃さ以上を、染まったマスとして数える。 */
export const WET_AT = 0.4;

/** 基準の出現率。rate × この値 粒/秒/100万px²。 */
export const SPAWN_PER_MILLION_PX = 3;

/** 染みの半径の上限（px）。 */
export const R_MAX = 720;
