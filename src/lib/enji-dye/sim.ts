import { ACC, CELL, R_MAX, SPAWN_PER_MILLION_PX, WET_AT } from "./constants";

export type Satellite = { a: number; d: number; r: number };

export type Drop = {
  nx: number;
  ny: number;
  t0: number;
  R: number;
  wob: number;
  am: [number, number, number];
  ph: [number, number, number];
  asp: number;
  rot: number;
  softK: number;
  rimK: number;
  dur: number;
  sats: Satellite[];
  baked: boolean;
  s: number;
  done: number;
  hs: number;
  hk: number;
};

export type DyeSimOpts = {
  rate: number;
  target: number;
  size: number;
  vary: number;
  wob: number;
  hue: number;
  acc: number;
  single: number;
  grow: number;
  negK: number;
  posK: number;
};

export type DyeState = "rain" | "done";

export type DyeSim = {
  step(dt: number): void;
  drops: Drop[];
  simT: number;
  state: DyeState;
  floodQ: number;
  coveredFraction(): number;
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

export function createDyeSim(seed: number, width: number, height: number, opts: DyeSimOpts): DyeSim {
  const rand = mulberry(seed);
  const gphase: [number, number] = [rand() * 6.28, rand() * 6.28];
  const gw = Math.ceil(width / CELL);
  const gh = Math.ceil(height / CELL);
  const total = gw * gh;
  const grid = new Float32Array(total);
  let covered = 0;
  const drops: Drop[] = [];
  let simT = 0;
  let acc = 0;
  let finishing = false;
  let finishT = 0;
  let floodQ = 0;
  let state: DyeState = "rain";
  const band = { x: 0.5, y: 0.5, until: 0 };

  const vnoise = (x: number): number =>
    0.5 + 0.25 * Math.sin(x * 1.3 + gphase[0]) + 0.25 * Math.sin(x * 2.7 + gphase[1]);

  const cellAt = (nx: number, ny: number): number =>
    Math.min(gw - 1, Math.floor((nx * width) / CELL)) + Math.min(gh - 1, Math.floor((ny * height) / CELL)) * gw;

  const newDrop = (nx: number, ny: number, t0: number, boost: number): Drop => {
    const V = opts.vary;
    const TAU = 6.2832;
    const base = 90 * opts.size * boost;
    // 基準より小さい染みは作らない。ばらつきは、基準以上の大きさだけに出す。
    const R = clamp(base * Math.exp((rand() + rand() + rand() - 1.5) * 0.9 * V), base, R_MAX);
    const drop: Drop = {
      nx,
      ny,
      t0,
      R,
      wob: (0.03 + 0.17 * rand()) * opts.wob,
      am: [0.5 + rand(), 0.4 + rand(), 0.3 + rand()],
      ph: [rand() * TAU, rand() * TAU, rand() * TAU],
      asp: 1 + 0.32 * V * rand(),
      rot: rand() * 3.1416,
      softK: 0.05 + 0.2 * rand(),
      rimK: 0.4 + 0.6 * rand(),
      dur: opts.grow * (0.7 + 0.6 * V * 0.5 + 0.3 * rand()),
      sats: [],
      baked: false,
      s: 0,
      done: 0,
      hs: 0,
      hk: 1,
    };
    drop.s = clamp(opts.single * (1 + (rand() - 0.5) * 0.9 * Math.min(1, V)), 0.15, 1);
    drop.done = drop.dur + 0.3;
    const accent = rand() < opts.acc ? ACC[Math.floor(rand() * ACC.length)] : null;
    const hv = rand() + rand() - 1;
    drop.hs = accent ? accent[0] : (hv < 0 ? hv * opts.negK : hv * opts.posK) * opts.hue;
    drop.hk = accent ? accent[1] : 1;
    const ns = rand() < 0.55 ? 1 + Math.floor(rand() * 5 * Math.min(1, V + 0.2)) : 0;
    for (let i = 0; i < ns; i++) {
      drop.sats.push({ a: rand() * TAU, d: 1.18 + rand() * 0.85, r: 0.05 + 0.1 * rand() });
    }
    return drop;
  };

  const markDrop = (drop: Drop): void => {
    const px = drop.nx * width;
    const py = drop.ny * height;
    const r = drop.R * 0.88 * Math.sqrt(drop.asp) * 0.95;
    const x0 = Math.max(0, Math.floor((px - r) / CELL));
    const x1 = Math.min(gw - 1, Math.floor((px + r) / CELL));
    const y0 = Math.max(0, Math.floor((py - r) / CELL));
    const y1 = Math.min(gh - 1, Math.floor((py + r) / CELL));
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const dx = (x + 0.5) * CELL - px;
        const dy = (y + 0.5) * CELL - py;
        if (dx * dx + dy * dy > r * r) continue;
        const i = x + y * gw;
        const w = grid[i];
        const nw = 1 - (1 - w) * (1 - drop.s * 0.97 - 0.02);
        if (w < WET_AT && nw >= WET_AT) covered++;
        grid[i] = nw;
      }
    }
  };

  const pick = (): [number, number] => {
    const wf = covered / total;
    const K = 1 + Math.floor(wf * 9);
    let best: [number, number] = [0.5, 0.5];
    let bw = 9;
    if (simT > band.until) {
      band.x = rand();
      band.y = rand();
      band.until = simT + 3 + rand() * 4;
    }
    for (let k = 0; k < K; k++) {
      let nx: number;
      let ny: number;
      if (rand() < 0.45) {
        nx = band.x + (rand() + rand() + rand() - 1.5) * 0.5 * (260 / width) * 2;
        ny = band.y + (rand() + rand() + rand() - 1.5) * 0.5 * (260 / height) * 2;
      } else {
        nx = rand();
        ny = rand();
      }
      nx = clamp(nx, 0.005, 0.995);
      ny = clamp(ny, 0.003, 0.997);
      const w = grid[cellAt(nx, ny)] + rand() * 0.25;
      if (w < bw) {
        bw = w;
        best = [nx, ny];
      }
    }
    return best;
  };

  const spawn = (): void => {
    const p = pick();
    const wf = covered / total;
    const drop = newDrop(p[0], p[1], simT, wf > 0.88 ? 1.25 : 1);
    drops.push(drop);
    markDrop(drop);
  };

  const needDone = (): boolean => covered / total >= Math.min(opts.target, 0.985);

  const sim: DyeSim = {
    drops,
    simT: 0,
    state: "rain",
    floodQ: 0,
    coveredFraction(): number {
      return covered / total;
    },
    step(dt: number): void {
      simT += dt;
      if (!finishing) {
        const gust = 0.5 + 0.95 * vnoise(simT / 6);
        const rate = opts.rate * SPAWN_PER_MILLION_PX * ((width * height) / 1e6) * gust;
        acc += rate * dt;
        while (acc >= 1) {
          acc -= 1;
          spawn();
        }
        if (needDone() || simT > 160) {
          finishing = true;
          finishT = simT;
        }
      } else {
        const settle = finishT + opts.grow * 1.0 + 0.8;
        if (opts.target >= 0.99 && simT > settle) floodQ = clamp((simT - settle) / 2.2, 0, 1);
        const endAt = settle + (opts.target >= 0.99 ? 2.2 : 0);
        if (simT >= endAt) state = "done";
      }
      sim.simT = simT;
      sim.state = state;
      sim.floodQ = floodQ;
    },
  };
  return sim;
}
