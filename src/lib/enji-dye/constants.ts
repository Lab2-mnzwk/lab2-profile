/** 補助文字・リンクのコントラスト比の下限。通常の基準 4.5 より低い。濃く染まり切った所に限る。意図的な設定。 */
export const LIM = 3.0;

export const DYE_DEFAULTS = {
  rate: 1,
  target: 1,
  size: 1.3,
  vary: 2,
  wob: 2,
  wetk: 1,
  lim: LIM,
  sat: 0.55,
  hue: 30,
  acc: 0.08,
  rim: 0.7,
  single: 0.55,
  mura: 0.75,
  grow: 3,
  spl: false,
  /** 縁のぼかし。1 が今の柔らかさ。小さいほど縁が鋭い。 */
  soft: 1,
  /** 色相のずれの係数。負の向き（橙・黄茶側）は等倍、正の向き（赤紫側）は 0.25 倍。 */
  negK: 1,
  posK: 0.25,
} as const;

/** 最も染まった色の基準。ライト / ダーク。 */
export const DEEP = {
  light: [150, 56, 48],
  dark: [14, 6, 7],
} as const;

/** 差し色。回転の正の向き＝赤紫・青紫側、負の向き＝橙・黄茶側。差し色は黄茶側だけ。色相の角度と、鮮やかさの倍率。 */
export const ACC = [
  [-40, 0.9],
  [-55, 0.9],
] as const;

/** 濡れた度合いを記録する格子の一辺（px）。 */
export const CELL = 12;

/** この濃さ以上を、染まったマスとして数える。 */
export const WET_AT = 0.4;

/** 基準の出現率。rate × この値 粒/秒/100万px²。 */
export const SPAWN_PER_MILLION_PX = 3;

/** 染みの半径の上限（px）。 */
export const R_MAX = 720;

/** 臙脂の試し。now は今の効果。dye は染料、lurid はおどろおどろしさ。 */
export const ENJI_LOOKS = ["now", "dye", "lurid"] as const;

export type EnjiLook = (typeof ENJI_LOOKS)[number];

export const ENJI_LOOK_STORAGE_KEY = "lab2-enji-look";

export const ENJI_LOOK_LABEL: Record<EnjiLook, string> = {
  now: "今",
  dye: "染料",
  lurid: "おどろ",
};

type EnjiLookOverride = {
  spl?: boolean;
  wob?: number;
  hue?: number;
  acc?: number;
  negK?: number;
  grow?: number;
  rate?: number;
  size?: number;
  single?: number;
  sat?: number;
  soft?: number;
};

export const ENJI_LOOK_OVERRIDES: Record<EnjiLook, EnjiLookOverride> = {
  now: {},
  dye: {
    spl: false,
    wob: 0.7,
    hue: 8,
    acc: 0,
    negK: 0.35,
    grow: 1.15,
  },
  lurid: {
    rate: 0.4,
    size: 2.2,
    grow: 0.45,
    single: 0.92,
    sat: 0.95,
    hue: 8,
    acc: 0,
    negK: 0.2,
    soft: 0.2,
  },
};
