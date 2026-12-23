import { contrastRatio, oklchToRgb, rgbToOklch, type RgbTuple } from "@/lib/oklch";
import { ACC, DEEP_OKLCH } from "./constants";

export type Rgb = RgbTuple;

export type DyePalette = {
  canvas: Rgb;
  ink: Rgb;
  "ink-body": Rgb;
  "ink-muted": Rgb;
  "ink-subtle": Rgb;
  accent: Rgb;
};

export type DyeColorOpts = {
  wetk: number;
  lim: number;
  acc: number;
  hueNeg: number;
  huePos: number;
};

export type DyeColors = {
  wet: Rgb;
  full: Rgb;
  rim: Rgb;
  maxMix: number;
  dropColor(hs: number, hk: number): Rgb;
  rimColor(hs: number, hk: number): Rgb;
};

/** 縁の染まり具合。面に対する倍率。 */
const RIM_DEPTH = 1.18;

type NeedKey = "ink" | "ink-body" | "ink-muted" | "ink-subtle" | "accent";

export { contrastRatio };

function need(lim: number): Record<NeedKey, number> {
  return {
    ink: lim + 2.5,
    "ink-body": lim + 1.5,
    "ink-muted": lim,
    "ink-subtle": lim,
    accent: lim,
  };
}

function checkShifts(opts: DyeColorOpts): Array<[number, number]> {
  const list: Array<[number, number]> = [
    [0, 1],
    [-opts.hueNeg, 1],
    [opts.huePos, 1],
    [-opts.hueNeg / 2, 1],
    [opts.huePos / 2, 1],
  ];
  if (opts.acc > 0) {
    for (const item of ACC) list.push([item[0], item[1]]);
  }
  return list;
}

export function computeDyeColors(palette: DyePalette, dark: boolean, opts: DyeColorOpts): DyeColors {
  const base = rgbToOklch(palette.canvas);
  const target = dark ? DEEP_OKLCH.dark : DEEP_OKLCH.light;

  const at = (m: number, dh = 0, cMul = 1): Rgb => {
    const L = base[0] + (target[0] - base[0]) * m;
    const C = (base[1] + (target[1] - base[1]) * m) * cMul;
    const h = (target[2] + dh + 360) % 360;
    return oklchToRgb(L, C, h);
  };

  const limits = need(opts.lim);
  const keys = Object.keys(limits) as NeedKey[];
  const shifts = checkShifts(opts);

  const rimAt = (m: number, dh: number, cMul: number): Rgb => at(Math.min(1, m * RIM_DEPTH), dh - 3, cMul * 1.16);

  // 染みの面だけでなく、いちばん濃い縁でも下限を割らない所まで
  const ok = (m: number): boolean =>
    shifts.every(([dh, cMul]) =>
      [at(m, dh, cMul), rimAt(m, dh, cMul)].every((col) =>
        keys.every((token) => contrastRatio(palette[token], col) >= limits[token]),
      ),
    );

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

  const mixLevel = lo * opts.wetk;

  return {
    wet: at(mixLevel, 0, 1),
    full: at(lo, 0, 1),
    rim: rimAt(mixLevel, 0, 1),
    maxMix: lo,
    dropColor(hs: number, hk: number): Rgb {
      return at(mixLevel, hs, hk);
    },
    rimColor(hs: number, hk: number): Rgb {
      return rimAt(mixLevel, hs, hk);
    },
  };
}
