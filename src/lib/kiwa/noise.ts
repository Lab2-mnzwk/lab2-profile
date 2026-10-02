export function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

export function smooth(x: number): number {
  x = clamp(x, 0, 1);
  return x * x * (3 - 2 * x);
}

export function sstep(a: number, b: number, x: number): number {
  return smooth((x - a) / (b - a));
}

export function lerp(a: number, b: number, k: number): number {
  return a + (b - a) * k;
}

export function h2(i: number, j: number, seed: number): number {
  let x = (i * 374761393 + j * 668265263 + seed * 1274126177) | 0;
  x = ((x ^ (x >>> 13)) * 1274126177) | 0;
  x = x ^ (x >>> 16);
  return (x >>> 0) / 4294967296;
}

export function vn2(x: number, y: number, seed: number): number {
  const i = Math.floor(x);
  const j = Math.floor(y);
  let fx = x - i;
  let fy = y - j;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  const a = h2(i, j, seed);
  const b = h2(i + 1, j, seed);
  const c = h2(i, j + 1, seed);
  const d = h2(i + 1, j + 1, seed);
  return lerp(lerp(a, b, fx), lerp(c, d, fx), fy);
}
