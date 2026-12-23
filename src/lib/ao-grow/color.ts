import { contrastRatio, oklchToRgb, rgbToOklch, type RgbTuple } from "@/lib/oklch";
import { BLUE_HOUR_HUE, CHECK_HUES, TARGET_OKLCH, WASH_HUE } from "./constants";

export type Rgb = RgbTuple;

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
};

export type AoColors = {
  full: Rgb;
  blueHour: Rgb;
  maxMix: number;
  bladeBase(u: number, hue: number): Rgb;
  bladeTip(u: number, hue: number): Rgb;
};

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

export function computeAoColors(palette: AoPalette, dark: boolean, opts: AoColorOpts): AoColors {
  const base = rgbToOklch(palette.canvas);
  const target = dark ? TARGET_OKLCH.dark : TARGET_OKLCH.light;

  const at = (m: number, hue: number, cMul = 1): Rgb => {
    const L = base[0] + (target.L - base[0]) * m;
    const C = (base[1] + (target.C - base[1]) * m) * cMul;
    return oklchToRgb(L, C, (hue + 360) % 360);
  };

  const limits = need(opts.lim);
  const keys = Object.keys(limits) as NeedKey[];

  const ok = (m: number): boolean =>
    CHECK_HUES.every((h) => {
      const col = at(m, h, 1);
      return keys.every((token) => contrastRatio(palette[token], col) >= limits[token]);
    });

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

  const mixFull = lo * opts.wetk;
  const full = at(mixFull, WASH_HUE, 1);
  const blueHour = at(lo * 0.86, BLUE_HOUR_HUE, 0.92);

  return {
    full,
    blueHour,
    maxMix: lo,
    bladeBase(u: number, hue: number): Rgb {
      return at(lo * 0.95 * u, hue, 1.04);
    },
    bladeTip(u: number, hue: number): Rgb {
      return at(lo * 0.56 * u, hue - 10, 0.85);
    },
  };
}
