import { MAX_BLADES } from "./constants";

export type Blade = {
  nx: number;
  t0: number;
  L: number;
  leaf: boolean;
  w: number;
  bend: number;
  curl: number;
  fr: number;
  ph: number;
  hs: number;
  u: number;
  a: number;
  dur: number;
  back: boolean;
  done: number;
};

export type AoSimOpts = {
  rate: number;
  T: number;
  hmax: number;
  dens: number;
  wid: number;
  leaf: number;
  bend: number;
  vary: number;
  hue: number;
  blue: number;
  depth: number;
  grow: number;
};

export type AoState = "grow" | "done";

export type AoSim = {
  blades: Blade[];
  step(dt: number): void;
  simT: number;
  state: AoState;
  progress(): number;
};

function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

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
  x = clamp(x, 0, 1);
  return x * x * (3 - 2 * x);
}

function ease(x: number): number {
  return 1 - (1 - x) * (1 - x);
}

export function createAoSim(seed: number, width: number, height: number, opts: AoSimOpts): AoSim {
  const rand = mulberry(seed);
  const tufts: number[] = [];
  const tuftCount = 9 + Math.floor(rand() * 8);
  for (let i = 0; i < tuftCount; i++) tufts.push(rand());

  const blades: Blade[] = [];
  let simT = 0;
  let acc = 0;
  let endAt = 0;
  let state: AoState = "grow";
  const expected = opts.rate * opts.dens * (width / 100) * 120;
  const rateScale = expected > MAX_BLADES ? MAX_BLADES / expected : 1;

  const pickX = (): number => {
    if (rand() < 0.62 && tufts.length) {
      const tuft = tufts[Math.floor(rand() * tufts.length)];
      return clamp(tuft + (rand() + rand() + rand() - 1.5) * 0.9 * (70 / width), 0, 1);
    }
    return rand();
  };

  const newBlade = (t0: number, x01: number): Blade => {
    const V = opts.vary;
    const TAU = 6.2832;
    const hm = opts.hmax * (0.14 + 0.86 * smooth((t0 / opts.T) * 1.15));
    const leaf = rand() < opts.leaf;
    const L = clamp(
      hm *
        (0.18 + 0.82 * Math.pow(rand(), 1.1 - 0.25 * Math.min(V, 1.5))) *
        (1 + (rand() - 0.5) * 0.25 * V),
      0.04,
      1.05,
    );
    const w0 = leaf ? 14 + 12 * rand() : 4 + 7 * Math.pow(rand(), 1.4);
    const blade: Blade = {
      nx: x01,
      t0,
      L,
      leaf,
      w: w0 * opts.wid * (1 + (rand() - 0.5) * 0.5 * V),
      bend: (rand() - 0.5) * 2 * (leaf ? 0.22 : 0.3) * opts.bend,
      curl: (rand() - 0.5) * 0.18 * opts.bend,
      fr: 2 + rand() * 3,
      ph: rand() * TAU,
      hs: 0,
      u: 0,
      a: 0,
      dur: 0,
      back: false,
      done: 0,
    };
    const hv = rand() + rand() - 1;
    const base = -opts.blue * 12;
    const blueSpan = opts.hue * 0.7;
    const yellowSpan = opts.hue * (1 - 0.8 * opts.blue);
    blade.hs = base + (hv > 0 ? hv * yellowSpan : hv * blueSpan);
    blade.u = clamp(1 - V * 0.5 * rand() * 0.9, 0.35, 1);
    blade.a = clamp((0.55 + 0.3 * rand()) * (1 + (rand() - 0.5) * 0.3 * V), 0.3, 0.9);
    blade.dur = opts.grow * (0.7 + 0.6 * rand()) * (0.6 + 0.8 * L);
    const depth = opts.depth;
    blade.back = depth > 0 && rand() < 0.45;
    if (blade.back) {
      blade.w *= 1 - 0.45 * depth;
      blade.a *= 1 - 0.4 * depth;
      blade.hs += -14 * depth;
      blade.L *= 1 - 0.12 * depth;
      blade.u = Math.min(blade.u, 1) * (1 - 0.15 * depth);
    } else {
      blade.w *= 1 + 0.15 * depth;
    }
    blade.done = blade.dur + 0.1;
    return blade;
  };

  const sim: AoSim = {
    blades,
    simT: 0,
    state: "grow",
    step(dt: number): void {
      simT += dt;
      const x = simT / opts.T;
      if (x < 1) {
        const total = opts.dens * (width / 100) * 120;
        const rate = opts.rate * rateScale * (total / opts.T) * (Math.PI / 2) * Math.sin(Math.PI * x);
        acc += rate * dt;
        while (acc >= 1) {
          acc -= 1;
          blades.push(newBlade(simT, pickX()));
        }
      } else if (!endAt) {
        endAt = simT + opts.grow * 1.8 + 0.5;
      }
      if (endAt && simT >= endAt) state = "done";
      sim.simT = simT;
      sim.state = state;
    },
    progress(): number {
      return state === "done" ? 1 : ease(clamp(simT / (opts.T * 0.9), 0, 1));
    },
  };
  return sim;
}

/** 左辺を根元から先端、右辺を先端から根元。g は伸びた割合（0〜1）。 */
export function bladeOutline(blade: Blade, width: number, height: number, g: number): Array<[number, number]> {
  const N = 9;
  const px = blade.nx * width;
  const base = height + 6;
  const Lpx = blade.L * height;
  const left: Array<[number, number]> = [];
  const right: Array<[number, number]> = [];
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * g;
    const cx = px + blade.bend * Lpx * Math.pow(t, 1.7) + blade.curl * Lpx * Math.sin(t * blade.fr + blade.ph) * t;
    const cy = base - Lpx * t;
    const t2 = Math.min(1, t + 0.01);
    const dx = blade.bend * Lpx * (Math.pow(t2, 1.7) - Math.pow(t, 1.7));
    const dy = -Lpx * (t2 - t);
    const n = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / n;
    const ny = dx / n;
    const u = i / N;
    let w = blade.leaf
      ? blade.w * Math.sin(Math.PI * Math.pow(u, 0.62)) * (1 - 0.15 * u)
      : blade.w * Math.pow(1 - u, 0.9);
    w = w * 0.5 + (i === N ? 0 : 0.1);
    left.push([cx + nx * w, cy + ny * w]);
    right.push([cx - nx * w, cy - ny * w]);
  }
  const points = left.slice();
  for (let i = N; i >= 0; i--) points.push(right[i]);
  return points;
}
