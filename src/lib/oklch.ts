export type RgbTuple = [number, number, number];
export type OklchTuple = [number, number, number];

export function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

export function srgb2lin(v: number): number {
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

export function lin2srgb(v: number): number {
  return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
}

export function relativeLuminance(rgb: RgbTuple): number {
  return (
    0.2126 * srgb2lin(rgb[0] / 255) +
    0.7152 * srgb2lin(rgb[1] / 255) +
    0.0722 * srgb2lin(rgb[2] / 255)
  );
}

export function contrastRatio(a: RgbTuple, b: RgbTuple): number {
  const x = relativeLuminance(a);
  const y = relativeLuminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function oklchToLinearRgb(L: number, C: number, h: number): [number, number, number] {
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

function inGamut(rgb: [number, number, number]): boolean {
  return (
    rgb[0] >= -1e-4 &&
    rgb[0] <= 1 + 1e-4 &&
    rgb[1] >= -1e-4 &&
    rgb[1] <= 1 + 1e-4 &&
    rgb[2] >= -1e-4 &&
    rgb[2] <= 1 + 1e-4
  );
}

/** OKLCH から sRGB（0〜255）へ変換。色域外なら彩度 C を二分探索で収める。 */
export function oklchToRgb(L: number, C: number, h: number): RgbTuple {
  let c = Math.max(0, C);
  if (!inGamut(oklchToLinearRgb(L, c, h))) {
    let lo = 0;
    let hi = c;
    for (let i = 0; i < 22; i++) {
      const mid = (lo + hi) / 2;
      if (inGamut(oklchToLinearRgb(L, mid, h))) lo = mid;
      else hi = mid;
    }
    c = lo;
  }
  const raw = oklchToLinearRgb(L, c, h);
  return [
    Math.round(255 * lin2srgb(clamp(raw[0], 0, 1))),
    Math.round(255 * lin2srgb(clamp(raw[1], 0, 1))),
    Math.round(255 * lin2srgb(clamp(raw[2], 0, 1))),
  ];
}

/** sRGB（0〜255）から OKLCH へ変換。 */
export function rgbToOklch(rgb: RgbTuple): OklchTuple {
  const r = srgb2lin(rgb[0] / 255);
  const g = srgb2lin(rgb[1] / 255);
  const b = srgb2lin(rgb[2] / 255);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(a, bb);
  const h = ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360;
  return [L, C, h];
}
