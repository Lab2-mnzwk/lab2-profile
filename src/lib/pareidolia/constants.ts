/** 本サイト用のコントラスト目標。ink 系は canvas / surface / surface-muted のすべてに対して、badge-ink は badge-bg に対して。 */
export const CONTRAST_TARGETS = {
  ink: 10,
  "ink-body": 7,
  "ink-muted": 5.5,
  "ink-subtle": 4.5,
  "ink-faint": 3,
  accent: 4.5,
  "badge-ink": 4.5,
} as const;

export const PRESETS = {
  light: { st: 1.5, vf: 0.35 },
  dark: { st: 1.45, vf: 0.3 },
} as const;

export const FIELD_SOFT = 0.5;
export const FIELD_FN = 44;
export const FIELD_WF = 1.25;
export const FIELD_WM = 0.75;
export const FIELD_WC = 1.5;
export const LAYER_SIZES = [160, 256, 384] as const;

/** 色の移ろいの速さ（倍）。 */
export const COLOR_SPEED = 1;
/** 文字の濃淡模様が漂う周期（秒）。 */
export const DRIFT_PERIOD_SEC = 120;
/** 開いてすぐ、全文が読める時間（秒）。 */
export const HOLD_SEC = 1.0;
/** 読める状態から模様へ溶ける時間（秒）。 */
export const DISSOLVE_SEC = 5.0;
/** 要素ごとに溶け始める時刻のばらつき（秒）。0 からこの値まで。 */
export const DISSOLVE_JITTER_SEC = 0.25;
