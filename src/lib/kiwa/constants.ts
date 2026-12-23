/** 層が要素の矩形より外側に持つ余白（px）。いちばん広いぼかしが収まる幅。 */
export const PAD = 44;

/** 注目が届く距離（px）。 */
export const REACH = 280;

/** 濃さのむらが巡る速さ（倍）。 */
export const SPEED = 1;

/** 見えている度合いが立ち上がる時定数（秒）。 */
export const TAU_IN = 2.4;

/** 立ち上がり倍率の最短。 */
export const RISE_MIN = 0.2;

/** 立ち上がり切るまでの時定数の最長（秒）。 */
export const CLEAR_MAX = 3;

/** 地へほどける時定数の最短と最長（秒）。要素ごとにこのあいだ。 */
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

/** 注目が無いときの度合い。0 にすると、離れた境目は消える。 */
export const REST = 0.1;

/**
 * 片ぼかしの三つの層。w は線の太さ、blur はぼかし、res は描画解像度の上限。
 * wide＝地へほどけた状態、mid＝集まる途中、edge＝縁（外側の 1px だけが見える）。
 */
export const LAYERS = {
  wide: { w: 20, blur: 9, res: 0.5 },
  mid: { w: 7, blur: 2.4, res: 1 },
  edge: { w: 2, blur: 0, res: 2 },
} as const;

/** 層ごとの濃さ。上げると影付きのカードに見えてくる。 */
export const GAIN = {
  light: { wide: 0.12, mid: 0.17, edge: 0.78 },
  dark: { wide: 0.17, mid: 0.18, edge: 0.72 },
} as const;

/** 罫（top / bottom）の濃さの倍率と、両端で地へ消える長さ（px）。 */
export const RULE_GAIN = 0.6;
export const RULE_FADE = 90;

/** 層ごとの彩度（OKLCH）。ほどけた所にだけ色が差し、縁に集まると無彩色へ戻る。 */
export const CHROMA = {
  light: { wide: 0.13, mid: 0.07, edge: 0.012 },
  dark: { wide: 0.1, mid: 0.06, edge: 0.012 },
} as const;

/** 隣の要素との色相の差（度）。小さいほど、並んだ要素の色が近い。 */
export const HUE_STEP = 32;

/** 一つの輪郭の中での色相の振れ（度）。 */
export const HUE_DRIFT = 40;
