import { CONTRAST_TARGETS } from "./constants";

export type Rgb = { r: number; g: number; b: number };

export type TokenName =
  | "canvas"
  | "surface"
  | "surface-muted"
  | "ink"
  | "ink-body"
  | "ink-muted"
  | "ink-subtle"
  | "ink-faint"
  | "line"
  | "accent"
  | "badge-bg"
  | "badge-ink"
  | "badge-line";

export type Palette = Record<TokenName, Rgb>;

export type Phases = {
  h0: number;
  p: [number, number, number, number, number, number, number, number];
};

export type ColorParams = {
  h: number;
  cb: number;
  dh: number;
  ct: number;
  ah: number;
  ca: number;
  j: number;
};

type LinearRgb = [number, number, number];

type Quantized = Rgb & { lum: number };

function lin2srgb(v: number): number {
  return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
}

function srgb2lin(v: number): number {
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function oklchRaw(L: number, C: number, h: number): LinearRgb {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
  const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
  const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

function inGamut(rgb: LinearRgb): boolean {
  return rgb.every((v) => v >= -1e-4 && v <= 1 + 1e-4);
}

function makeColor(L: number, C: number, h: number): Quantized {
  let c = C;
  if (!inGamut(oklchRaw(L, c, h))) {
    let lo = 0;
    let hi = C;
    for (let i = 0; i < 22; i++) {
      const mid = (lo + hi) / 2;
      if (inGamut(oklchRaw(L, mid, h))) lo = mid;
      else hi = mid;
    }
    c = lo;
  }
  const q = oklchRaw(L, c, h).map((v) => Math.round(255 * lin2srgb(Math.min(1, Math.max(0, v)))));
  const lq = q.map((x) => srgb2lin(x / 255));
  return {
    r: q[0],
    g: q[1],
    b: q[2],
    lum: 0.2126 * lq[0] + 0.7152 * lq[1] + 0.0722 * lq[2],
  };
}

function ratio(a: Quantized, b: Quantized): number {
  const hi = Math.max(a.lum, b.lum);
  const lo = Math.min(a.lum, b.lum);
  return (hi + 0.05) / (lo + 0.05);
}

function fit(bgs: Quantized[], h: number, C: number, target: number, dark: boolean): Quantized {
  const far = dark ? 1 : 0;
  const near = dark ? 0 : 1;
  const ok = (L: number): boolean => {
    const color = makeColor(L, C, h);
    return bgs.every((bg) => ratio(color, bg) >= target);
  };
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 26; i++) {
    const mid = (lo + hi) / 2;
    if (ok(far + (near - far) * mid)) lo = mid;
    else hi = mid;
  }
  return makeColor(far + (near - far) * lo, C, h);
}

function rgbOf(color: Quantized): Rgb {
  return { r: color.r, g: color.g, b: color.b };
}

export function createPhases(rand: () => number = Math.random): Phases {
  const p: Phases["p"] = [0, 0, 0, 0, 0, 0, 0, 0];
  for (let i = 0; i < 8; i++) p[i] = rand() * Math.PI * 2;
  return { h0: rand() * 360, p };
}

export function paramsAt(phases: Phases, t: number): ColorParams {
  const wave = (period: number, phase: number): number => Math.sin((2 * Math.PI * t) / period + phase);
  const h = (((phases.h0 + 100 * wave(150, phases.p[0]) + 50 * wave(53, phases.p[1])) % 360) + 360) % 360;
  // 黄土色帯（h ≈ 65°〜115°）を通過するときだけ背景彩度を穏やかに抑えて亜麻色・生成りに整える
  const mudDist = Math.abs((((h - 90) + 540) % 360) - 180);
  const mudGuard = 1 - 0.45 * Math.exp(-(mudDist * mudDist) / (2 * 26 * 26));
  const cb = (0.038 + 0.02 * wave(71, phases.p[2])) * mudGuard;
  // 正反対の補色衝突（+180°）を避け、分裂補色（+148° ± 24°）で絵画的な調和を保つ
  const ah = (((h + 148 + 24 * wave(61, phases.p[5])) % 360) + 360) % 360;
  return {
    h,
    cb,
    dh: 24 * wave(97, phases.p[3]),
    ct: 0.044 + 0.02 * wave(83, phases.p[4]),
    ah,
    ca: 0.12 + 0.028 * wave(67, phases.p[6]),
    j: 0.5 + 0.5 * wave(113, phases.p[7]),
  };
}

export function buildPalette(params: ColorParams, dark: boolean): Palette {
  const L0 = dark ? 0.15 + params.j * 0.08 : 0.92 + params.j * 0.045;
  const dir = dark ? 1 : -1;
  const canvas = makeColor(L0, params.cb, params.h);
  const surface = makeColor(dark ? L0 + 0.035 : Math.min(0.99, L0 + 0.025), params.cb * 0.6, params.h);
  const surfaceMuted = makeColor(dark ? Math.max(0.08, L0 - 0.03) : L0 - 0.03, params.cb * 0.9, params.h);
  const bgs = [canvas, surface, surfaceMuted];
  const th = (params.h + params.dh + 360) % 360;
  const line = makeColor(L0 + dir * 0.12, params.cb * 0.8, params.h);
  const badgeBg = makeColor(dark ? L0 + 0.06 : L0 - 0.045, 0.05, params.ah);
  const badgeLine = makeColor(dark ? L0 + 0.15 : L0 - 0.13, 0.05, params.ah);
  const targets = CONTRAST_TARGETS;
  return {
    canvas: rgbOf(canvas),
    surface: rgbOf(surface),
    "surface-muted": rgbOf(surfaceMuted),
    ink: rgbOf(fit(bgs, th, params.ct, targets.ink, dark)),
    "ink-body": rgbOf(fit(bgs, th, params.ct, targets["ink-body"], dark)),
    "ink-muted": rgbOf(fit(bgs, th, params.ct, targets["ink-muted"], dark)),
    "ink-subtle": rgbOf(fit(bgs, th, params.ct, targets["ink-subtle"], dark)),
    "ink-faint": rgbOf(fit(bgs, th, params.ct, targets["ink-faint"], dark)),
    line: rgbOf(line),
    accent: rgbOf(fit(bgs, params.ah, params.ca, targets.accent, dark)),
    "badge-bg": rgbOf(badgeBg),
    "badge-ink": rgbOf(fit([badgeBg], params.ah, params.ca * 0.8, targets["badge-ink"], dark)),
    "badge-line": rgbOf(badgeLine),
  };
}

export function toTriplet(color: Rgb): string {
  return `${color.r} ${color.g} ${color.b}`;
}
