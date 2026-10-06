/** 試作 kiwa-proto-05 の初期値。薄まる時定数は要素ごとに FADE_MIN〜FADE_MAX 秒。 */
export const KIWA_DEFAULTS = {
  amp: 3.2,
  fade: 0.6,
  vanish: 0.6,
  strands: 4,
  blur: 7.6,
  tint: 0.19,
  rhythm: 0.95,
  out: 24,
  R: 280,
  base: 0,
  ink: 1,
  speed: 0.7,
} as const;

/** 層が要素の矩形より外側に持つ余白（px）。 */
export const PAD = 40;

/** ぼかした線の太さ。 */
export const BLUR_W = 2.6;

/** 鋭い線の太さ。 */
export const SHARP_W = 1.2;

/** 見えている度合いが立ち上がる時定数（秒）。試作は 0.28。じわっと滲むよう遅くしている。 */
export const TAU_IN = 2.4;

/** 立ち上がり倍率の最短。TAU_IN と掛けた値が、線が描き始まるまでの最短の時定数。 */
export const RISE_MIN = 0.2;

/** 線が描き始まるまでの時定数の最長（秒）。 */
export const CLEAR_MAX = 3;

/** 薄まる時定数の最短と最長（秒）。要素ごとにこのあいだ。 */
export const FADE_MIN = 2;
export const FADE_MAX = 9;

/** 注目の位置が追う時定数（秒）。 */
export const FOCUS_POS = 0.09;

/** 注目の強さが追う時定数（秒）。 */
export const FOCUS_AMOUNT = 0.2;

/** 直線の点の間隔（px）。 */
export const LINE_STEP = 7;

/** 円弧の点の間隔（px）。粗いと角が角ばる。 */
export const ARC_STEP = 1.5;

/** 要素ごとの乱数をずらす幅。 */
export const SEED_STRIDE = 37;

/** この濃さ未満は、描かない。 */
export const VIS_DRAW = 0.004;

/** 注目が無いとき、これ未満は 0 に落とす。 */
export const VIS_SNAP = 0.003;

/** 線の色の鮮やかさが、濃い所で落ちる割合。 */
export const LINE_CHROMA_FALLOFF = 0.55;

/** ダークのとき、線の色相の振れを強める倍率。 */
export const LINE_CHROMA_DARK = 1.4;

/** 段落の枠。立ち止まった所に、ありえた境目を描く。 */
export const GHOST = {
  strands: 3,
  offset: 5,
  offsetSpread: 4,
  ring: 1.6,
  radius: 10,
  sample: 3,
  amp: 2.4,
  rise: 0.55,
  hold: 0.5,
  sharpW: 1,
  softK: 0.7,
  sharpK: 0.75,
  softGain: 1.3,
  sharpGain: 1.5,
  ink: 0.3,
} as const;
