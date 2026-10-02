/** 補助文字・リンクのコントラスト比の下限。通常の4.5より低い。濃く茂り切った所に限る。意図的な設定。 */
export const LIM = 3.0;

/** 試作 ao-grow-proto-06 の初期値。見た目調整用の mode / only / seed は含まない。 */
export const AO_DEFAULTS = {
  rate: 1.7,
  T: 30,
  hmax: 1,
  dens: 2,
  wid: 2.5,
  leaf: 0.5,
  bend: 1.3,
  vary: 1.4,
  hue: 60,
  blue: 0.95,
  depth: 0.8,
  hour: 0.8,
  wetk: 0.7,
  lim: LIM,
  sat: 0.2,
  wash: 0.8,
  grow: 2.5,
} as const;

/** 最も茂った色の基準。ライトは深い緑、ダークは明るい苔色。 */
export const DEEP = {
  light: [18, 78, 52],
  dark: [96, 160, 120],
} as const;

/** 総本数の上限。超える場合は発生率を比例して下げる。通常の幅では当たらない。 */
export const MAX_BLADES = 9000;

/** 描画時の解像度係数。このステップでは定義のみ。 */
export const AO_SCALE = 0.6;

/** 描画時の画素数上限。このステップでは定義のみ。 */
export const PIXEL_CAP = 1.6e6;
