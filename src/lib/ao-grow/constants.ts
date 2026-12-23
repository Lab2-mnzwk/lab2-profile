/** 補助文字・リンクのコントラスト比の下限。通常の4.5より低い。濃く茂り切った所に限る。意図的な設定。 */
export const LIM = 3.0;

export const AO_DEFAULTS = {
  rate: 1.7,
  T: 30,
  hmax: 1,
  dens: 2,
  wid: 2.5,
  leaf: 0.5,
  bend: 1.3,
  vary: 1.4,
  depth: 0.8,
  hour: 0.8,
  wetk: 0.92,
  lim: LIM,
  wash: 0.8,
  grow: 2.5,
} as const;

/** OKLCH 目標の明度・彩度。ライトは淡い朝霧へ沈む蒼緑、ダークは夜森から立ち上がる藍・苔色。 */
export const TARGET_OKLCH = {
  light: { L: 0.62, C: 0.075 },
  dark: { L: 0.41, C: 0.086 },
} as const;

/** 紫へ転ばない蒼〜常磐〜若葉の検証色相帯（OKLCH 度）。 */
export const CHECK_HUES = [142, 160, 180, 208, 224] as const;

/** 青い時間（薄暮の蒼穹）の色相。 */
export const BLUE_HOUR_HUE = 224;

/** 根元の帯（wash）の基準色相。 */
export const WASH_HUE = 166;

/** 総本数の上限。超える場合は発生率を比例して下げる。通常の幅では当たらない。 */
export const MAX_BLADES = 9000;

/** 描画時の解像度係数。 */
export const AO_SCALE = 0.6;

/** 描画時の画素数上限。 */
export const PIXEL_CAP = 1.6e6;
