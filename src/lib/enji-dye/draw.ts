import type { DyeColors, Rgb } from "./color";
import type { Drop } from "./sim";

export type DyeDrawOpts = {
  spl: boolean;
  mura: number;
  soft: number;
  rim: number;
};

function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

function ease(x: number): number {
  return 1 - (1 - x) * (1 - x);
}

function smooth(x: number): number {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
}

function rgba(color: Rgb, alpha: number): string {
  return `rgba(${color[0]},${color[1]},${color[2]},${clamp(alpha, 0, 1).toFixed(3)})`;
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

function shapePath(
  ctx: CanvasRenderingContext2D,
  drop: Drop,
  px: number,
  py: number,
  radius: number,
): void {
  const steps = 36;
  const co = Math.cos(drop.rot);
  const si = Math.sin(drop.rot);
  const sa = Math.sqrt(drop.asp);
  const points: Array<[number, number]> = [];
  for (let i = 0; i < steps; i++) {
    const th = (i / steps) * 6.2832;
    let m = 1;
    for (let k = 0; k < 3; k++) m += ((drop.wob * drop.am[k]) / (k + 1)) * Math.cos((k + 2) * th + drop.ph[k]);
    const x = radius * m * Math.cos(th) * sa;
    const y = (radius * m * Math.sin(th)) / sa;
    points.push([px + x * co - y * si, py + x * si + y * co]);
  }
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 0; i < steps; i++) {
    const p0 = points[(i - 1 + steps) % steps];
    const p1 = points[i];
    const p2 = points[(i + 1) % steps];
    const p3 = points[(i + 2) % steps];
    ctx.bezierCurveTo(
      p1[0] + (p2[0] - p0[0]) / 6,
      p1[1] + (p2[1] - p0[1]) / 6,
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
      p2[0],
      p2[1],
    );
  }
  ctx.closePath();
}

export function drawDrop(
  ctx: CanvasRenderingContext2D,
  drop: Drop,
  tau: number,
  colors: Pick<DyeColors, "dropColor" | "rimColor">,
  opts: Pick<DyeDrawOpts, "spl" | "soft" | "rim">,
  scale: number,
  width: number,
  height: number,
): void {
  const x = tau === Infinity ? 1 : clamp(tau / drop.dur, 0, 1);
  const g = ease(x);
  const radius = drop.R * (0.4 + 0.6 * g);
  const alpha = drop.s * g;
  const px = drop.nx * width;
  const py = drop.ny * height;
  const wet = colors.dropColor(drop.hs, drop.hk);

  ctx.save();
  ctx.shadowColor = rgba(wet, alpha * 0.85);
  ctx.shadowBlur = drop.softK * radius * scale * 2.2 * opts.soft;
  ctx.fillStyle = rgba(wet, alpha);
  shapePath(ctx, drop, px, py, radius);
  ctx.fill();

  // 乾き際の顔料溜まり（バックラン／縁取り）
  if (opts.rim > 0 && g > 0.35) {
    const rimProgress = smooth((g - 0.35) / 0.65);
    const rimCol = colors.rimColor(drop.hs, drop.hk);
    ctx.shadowBlur = Math.max(2, radius * 0.045 * scale);
    ctx.shadowColor = rgba(rimCol, alpha * 0.38 * opts.rim * rimProgress);
    ctx.strokeStyle = rgba(rimCol, alpha * 0.42 * opts.rim * drop.rimK * rimProgress);
    ctx.lineWidth = Math.max(1.2, Math.min(4.2, radius * 0.022));
    ctx.stroke();
  }
  ctx.restore();

  if (opts.spl && g > 0.3 && drop.sats.length) {
    const sq = clamp((g - 0.3) / 0.4, 0, 1);
    for (const sat of drop.sats) {
      const sr = drop.R * sat.r * sq;
      const sx = px + Math.cos(sat.a) * drop.R * sat.d;
      const sy = py + Math.sin(sat.a) * drop.R * sat.d;
      ctx.fillStyle = rgba(wet, drop.s * 0.95 * sq);
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, 6.2832);
      ctx.fill();
    }
  }
}

let muraCanvas: HTMLCanvasElement | null = null;
let muraKey = "";

export function clearMuraCache(): void {
  muraCanvas = null;
  muraKey = "";
}

function muraImage(width: number, height: number, seed: number): HTMLCanvasElement {
  const key = `${width}x${height}:${seed}`;
  if (muraCanvas && muraKey === key) return muraCanvas;
  const w = Math.max(8, Math.round(width / 8));
  const h = Math.max(8, Math.round(height / 8));
  const canvas = document.createElement("canvas");
  const rand = mulberry(seed ^ 0x5bd1e995);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const image = ctx.createImageData(w, h);
  const cells: Array<[number, number]> = [
    [240 / 8, 0.6],
    [80 / 8, 0.4],
  ];
  const layers = cells.map((cell) => {
    const gx = Math.ceil(w / cell[0]) + 2;
    const gy = Math.ceil(h / cell[0]) + 2;
    const grid: number[] = [];
    for (let i = 0; i < gx * gy; i++) grid.push(rand());
    return { cell: cell[0], wgt: cell[1], gx, grid };
  });
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let v = 0;
      for (const layer of layers) {
        const fx = x / layer.cell;
        const fy = y / layer.cell;
        const ix = Math.floor(fx);
        const iy = Math.floor(fy);
        let tx = fx - ix;
        let ty = fy - iy;
        tx = tx * tx * (3 - 2 * tx);
        ty = ty * ty * (3 - 2 * ty);
        const a = layer.grid[iy * layer.gx + ix];
        const b = layer.grid[iy * layer.gx + ix + 1];
        const c1 = layer.grid[(iy + 1) * layer.gx + ix];
        const d = layer.grid[(iy + 1) * layer.gx + ix + 1];
        v += layer.wgt * (a + (b - a) * tx + (c1 - a + (a - b - c1 + d) * tx) * ty);
      }
      image.data[(y * w + x) * 4 + 3] = Math.round(clamp((v - 0.2) / 0.6, 0, 1) * 255);
    }
  }
  ctx.putImageData(image, 0, 0);
  muraCanvas = canvas;
  muraKey = key;
  return canvas;
}

export function applyMura(
  ctx: CanvasRenderingContext2D,
  amount: number,
  mura: number,
  width: number,
  height: number,
  seed: number,
): void {
  const mix = 0.45 * mura * amount;
  if (mix <= 0) return;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "destination-out";
  ctx.globalAlpha = mix;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(muraImage(width, height, seed), 0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.restore();
}

/** 全面に敷く下地の濃さ。小さいほど、最後に染めむらが残る。 */
export function floodCoverage(mura: number): number {
  return 1 - 0.6 * mura;
}

export function paintFlood(
  ctx: CanvasRenderingContext2D,
  color: Rgb,
  floodQ: number,
  mura: number,
  width: number,
  height: number,
  seed: number,
): void {
  if (floodQ <= 0) return;
  const eased = ease(floodQ);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "destination-over";
  ctx.fillStyle = rgba(color, floodCoverage(mura) * eased);
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.globalCompositeOperation = "source-over";
  applyMura(ctx, eased, mura, width, height, seed);
}
