import { LAYER_SIZES } from "./constants";

export type FieldOpts = {
  st: number;
  vf: number;
  fn: number;
  soft: number;
  wf: number;
  wm: number;
  wc: number;
  seed: number;
};

export type AlphaFields = {
  alphas: [Float32Array, Float32Array, Float32Array];
  sizes: [number, number, number];
};

const LEGIBLE = 0.6;

function mulberry(seed: number): () => number {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function smooth(x: number): number {
  return x * x * (3 - 2 * x);
}

function noiseLayer(size: number, cell: number, rand: () => number): Float32Array {
  const g = Math.max(2, Math.round(size / cell));
  const lat = new Float32Array(g * g);
  const out = new Float32Array(size * size);
  for (let i = 0; i < lat.length; i++) lat[i] = rand();
  for (let y = 0; y < size; y++) {
    const fy = (y / size) * g;
    const iy = Math.floor(fy);
    const ty = smooth(fy - iy);
    const y0 = iy % g;
    const y1 = (iy + 1) % g;
    for (let x = 0; x < size; x++) {
      const fx = (x / size) * g;
      const ix = Math.floor(fx);
      const tx = smooth(fx - ix);
      const x0 = ix % g;
      const x1 = (ix + 1) % g;
      const a = lat[y0 * g + x0] + (lat[y0 * g + x1] - lat[y0 * g + x0]) * tx;
      const b = lat[y1 * g + x0] + (lat[y1 * g + x1] - lat[y1 * g + x0]) * tx;
      out[y * size + x] = a + (b - a) * ty;
    }
  }
  return out;
}

function rankField(size: number, cell: number, seed: number): Float32Array {
  const rand = mulberry(seed);
  const a = noiseLayer(size, cell, rand);
  const b = noiseLayer(size, cell / 2, rand);
  const n = new Float32Array(size * size);
  for (let i = 0; i < n.length; i++) n[i] = 0.75 * a[i] + 0.25 * b[i];
  const idx = new Uint32Array(n.length);
  for (let i = 0; i < idx.length; i++) idx[i] = i;
  idx.sort((x, y) => n[x] - n[y]);
  const rank = new Float32Array(n.length);
  for (let i = 0; i < idx.length; i++) rank[idx[i]] = i / (idx.length - 1);
  return rank;
}

function alphaAt(rank: number, floor: number, p: number, soft: number): number {
  const hi = 1 - p;
  const t = Math.min(1, Math.max(0, (rank - (hi - soft)) / soft));
  return floor + (1 - floor) * smooth(t);
}

function alphaFrom(rank: Float32Array, floor: number, p: number, soft: number): Float32Array {
  const out = new Float32Array(rank.length);
  const hi = 1 - p;
  const lo = hi - soft;
  for (let i = 0; i < rank.length; i++) {
    const t = Math.min(1, Math.max(0, (rank[i] - lo) / soft));
    out[i] = floor + (1 - floor) * smooth(t);
  }
  return out;
}

function legibleFraction(
  ranks: Float32Array[],
  sizes: number[],
  floors: number[],
  ps: number[],
  soft: number,
): number {
  let hit = 0;
  let tot = 0;
  for (let y = 0; y < 3000; y += 29) {
    for (let x = 0; x < 3000; x += 31) {
      let a = 1;
      for (let k = 0; k < ranks.length; k++) {
        const size = sizes[k];
        a *= alphaAt(ranks[k][(y % size) * size + (x % size)], floors[k], ps[k], soft);
      }
      tot++;
      if (a >= LEGIBLE) hit++;
    }
  }
  return hit / tot;
}

function solveP(
  ranks: Float32Array[],
  sizes: number[],
  floors: number[],
  shares: number[],
  target: number,
  soft: number,
): number[] {
  let lo = 0.02;
  let hi = 1;
  for (let i = 0; i < 10; i++) {
    const mid = (lo + hi) / 2;
    const ps = shares.map((share) => Math.pow(mid, share));
    if (legibleFraction(ranks, sizes, floors, ps, soft) < target) lo = mid;
    else hi = mid;
  }
  return shares.map((share) => Math.pow(hi, share));
}

export function computeAlphaFields(opts: FieldOpts): AlphaFields {
  const sizes: [number, number, number] = [LAYER_SIZES[0], LAYER_SIZES[1], LAYER_SIZES[2]];
  const cells = [Math.max(5, opts.fn * 0.3), opts.fn, opts.fn * 2.6];
  const weights = [opts.wf, opts.wm, opts.wc];
  const sum = weights[0] + weights[1] + weights[2];
  const shares = weights.map((weight) => (sum > 0 ? weight / sum : 0));
  const floor0 = opts.st <= 1 ? 1 - 0.9 * opts.st : 0.1 * Math.max(0, 1 - (opts.st - 1) / 0.5);
  const floors = shares.map((share) => Math.pow(floor0, share));
  const ranks: Float32Array[] = [];
  for (let i = 0; i < 3; i++) {
    ranks.push(rankField(sizes[i], cells[i], opts.seed + i * 7919));
  }
  const ps = sum > 0 ? solveP(ranks, sizes, floors, shares, opts.vf, opts.soft) : [1, 1, 1];
  const alphas: [Float32Array, Float32Array, Float32Array] = [
    alphaFrom(ranks[0], floors[0], ps[0], opts.soft),
    alphaFrom(ranks[1], floors[1], ps[1], opts.soft),
    alphaFrom(ranks[2], floors[2], ps[2], opts.soft),
  ];
  return { alphas, sizes };
}

/** クライアント専用。濃さ配列を PNG の data URL にする。 */
export function toMaskUrl(alpha: ArrayLike<number>, size: number): string {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas 2d context unavailable");
  const image = context.createImageData(size, size);
  for (let i = 0; i < alpha.length; i++) image.data[i * 4 + 3] = Math.round(alpha[i] * 255);
  context.putImageData(image, 0, 0);
  return canvas.toDataURL("image/png");
}
