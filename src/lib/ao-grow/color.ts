import { DEEP } from "./constants";

export type Rgb = [number, number, number];

export type AoPalette = {
  canvas: Rgb;
  ink: Rgb;
  "ink-body": Rgb;
  "ink-muted": Rgb;
  "ink-subtle": Rgb;
  accent: Rgb;
};

export type AoColorOpts = {
  wetk: number;
  lim: number;
  sat: number;
  hue: number;
  blue: number;
};

export type AoColors = {
  full: Rgb;
  blueHour: Rgb;
  maxMix: number;
  bladeColor(u: number, hs: number): Rgb;
};

type NeedKey = "ink" | "ink-body" | "ink-muted" | "ink-subtle" | "accent";

function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

function s2l(v: number): number {
  v /= 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function lum(c: Rgb): number {
  return 0.2126 * s2l(c[0]) + 0.7152 * s2l(c[1]) + 0.0722 * s2l(c[2]);
}

export function contrastRatio(a: Rgb, b: Rgb): number {
  const x = lum(a);
  const y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function mix(a: Rgb, b: Rgb, k: number): Rgb {
  return [
    Math.round(a[0] + (b[0] - a[0]) * k),
    Math.round(a[1] + (b[1] - a[1]) * k),
    Math.round(a[2] + (b[2] - a[2]) * k),
  ];
}

function rotateHue(c: Rgb, deg: number): Rgb {
  if (!deg) return c;
  const r = c[0] / 255;
  const g = c[1] / 255;
  const b = c[2] / 255;
  const th = (deg * Math.PI) / 180;
  const co = Math.cos(th);
  const si = Math.sin(th);
  const y = 0.299 * r + 0.587 * g + 0.114 * b;
  const i = 0.596 * r - 0.274 * g - 0.322 * b;
  const q = 0.211 * r - 0.523 * g + 0.312 * b;
  const i2 = i * co - q * si;
  const q2 = i * si + q * co;
  return [
    clamp(Math.round((y + 0.956 * i2 + 0.621 * q2) * 255), 0, 255),
    clamp(Math.round((y - 0.272 * i2 - 0.647 * q2) * 255), 0, 255),
    clamp(Math.round((y - 1.106 * i2 + 1.703 * q2) * 255), 0, 255),
  ];
}

function vivid(c: Rgb, k: number): Rgb {
  const y = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
  return [
    clamp(Math.round(y + (c[0] - y) * (1 + k)), 0, 255),
    clamp(Math.round(y + (c[1] - y) * (1 + k)), 0, 255),
    clamp(Math.round(y + (c[2] - y) * (1 + k)), 0, 255),
  ];
}

/** 負の向きが青。青みを上げると全体が青緑へ寄る。 */
function hueBase(blue: number): number {
  return -blue * 12;
}

/** 青側は紫に寄らないよう、幅を抑える。 */
function hueBlue(hue: number): number {
  return hue * 0.7;
}

function hueYellow(hue: number, blue: number): number {
  return hue * (1 - 0.8 * blue);
}

/** 青い時間の色相。葉より一段青い。 */
function hourDeg(hue: number, blue: number): number {
  return hueBase(blue) - hueBlue(hue) - 22;
}

/** 葉の色相のずれと、青い時間。0 を含む。 */
export function aoShifts(hue: number, blue: number): number[] {
  const base = hueBase(blue);
  const lo = base - hueBlue(hue);
  const hi = base + hueYellow(hue, blue);
  return [0, base, lo, hi, (base + lo) / 2, (base + hi) / 2, hourDeg(hue, blue)];
}

function need(lim: number): Record<NeedKey, number> {
  return {
    ink: lim + 2.5,
    "ink-body": lim + 1.5,
    "ink-muted": lim,
    "ink-subtle": lim,
    accent: lim,
  };
}

export function computeAoColors(palette: AoPalette, dark: boolean, opts: AoColorOpts): AoColors {
  const deep: Rgb = dark
    ? [DEEP.dark[0], DEEP.dark[1], DEEP.dark[2]]
    : [DEEP.light[0], DEEP.light[1], DEEP.light[2]];
  const at = (m: number): Rgb => vivid(mix(palette.canvas, deep, m), opts.sat);
  const limits = need(opts.lim);
  const keys = Object.keys(limits) as NeedKey[];
  const shifts = aoShifts(opts.hue, opts.blue);
  const ok = (m: number): boolean => {
    const wet = at(m);
    return shifts.every((deg) => {
      const shifted = rotateHue(wet, deg);
      return keys.every((token) => contrastRatio(palette[token], shifted) >= limits[token]);
    });
  };
  let lo = 0;
  let hi = 1;
  if (ok(1)) lo = 1;
  else {
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (ok(mid)) lo = mid;
      else hi = mid;
    }
  }
  const full = at(lo * opts.wetk);
  return {
    full,
    blueHour: rotateHue(full, hourDeg(opts.hue, opts.blue)),
    maxMix: lo,
    bladeColor(u: number, hs: number): Rgb {
      return rotateHue(at(lo * opts.wetk * u), hs);
    },
  };
}
