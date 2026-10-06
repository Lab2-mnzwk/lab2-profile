import type { KiwaPalette, Rgb } from "./color";
import { lineRGB, rgbaStr } from "./color";
import { BLUR_W, CLEAR_MAX, FADE_MAX, FADE_MIN, GHOST, RISE_MIN, SHARP_W, TAU_IN, VIS_DRAW, VIS_SNAP } from "./constants";
import { h2, lerp, sstep, vn2 } from "./noise";
import { outline, type KiwaRect, type Outline, type OutlinePoint } from "./outline";

export type KiwaDrawOpts = {
  amp: number;
  fade: number;
  vanish: number;
  tint: number;
  rhythm: number;
  base: number;
  ink: number;
};

export type KiwaTargetParams = {
  speed: number;
  ampMul: number;
  kStrands: number;
  corner: [number, number, number, number];
  /** 立ち上がりの遅さ。TAU_IN と掛けた秒数が、はっきりするまでの時定数。 */
  rise: number;
  /** 薄まる時定数（秒）。要素ごとにばらす。 */
  fade: number;
};

export type Visibility = {
  values: Float32Array;
  active: boolean;
};

/** collect() の add。seed は要素ごとに SEED_STRIDE ずつずらした値。 */
export function targetParams(seed: number, rhythm: number, strands: number): KiwaTargetParams {
  return {
    speed: 1 + (h2(seed, 1, 1) - 0.5) * 1.1 * rhythm,
    ampMul: 1 + (h2(seed, 2, 1) - 0.5) * 1.2 * rhythm,
    kStrands: Math.max(1, Math.round(strands * (1 - rhythm * 0.55 * h2(seed, 3, 1)))),
    corner: [0, 1, 2, 3].map((corner) => (h2(seed, 10 + corner, 1) - 0.4) * 1.5 * rhythm) as [
      number,
      number,
      number,
      number,
    ],
    rise: RISE_MIN + h2(seed, 21, 6) * (CLEAR_MAX / TAU_IN - RISE_MIN),
    fade: FADE_MIN + h2(seed, 22, 7) * (FADE_MAX - FADE_MIN),
  };
}

/** 点ごとの「見えている度合い」。注目へ近づくと riseScale の速さで立ち上がり、離れると fadeSeconds で消える。 */
export function updateVisibility(
  points: readonly OutlinePoint[],
  current: Float32Array | null,
  focusX: number,
  focusY: number,
  focusAmount: number,
  dt: number,
  reach: number,
  fadeSeconds: number,
  reduced: boolean,
  riseScale = 1,
): Visibility {
  const values = current && current.length === points.length ? current : new Float32Array(points.length);
  const tauIn = TAU_IN * (riseScale > 0 ? riseScale : 1);
  const tauOut = fadeSeconds;
  const reach2 = reach * reach;
  let active = false;
  for (let i = 0; i < values.length; i++) {
    const point = points[i];
    const dx = point.x - focusX;
    const dy = point.y - focusY;
    const target = focusAmount > 0 ? Math.exp(-(dx * dx + dy * dy) / reach2) * focusAmount : 0;
    let next = values[i];
    if (reduced) next = target;
    else next += (target - next) * (1 - Math.exp(-dt / (target > next ? tauIn : tauOut)));
    if (next < VIS_SNAP && target === 0) next = 0;
    values[i] = next;
    if (next > 0) active = true;
  }
  return { values, active };
}

/** 1本の際。time は試作と同じく、すでに speed を掛けた時刻。 */
export function drawStrand(
  soft: CanvasRenderingContext2D,
  sharp: CanvasRenderingContext2D,
  path: Outline,
  visibility: ArrayLike<number>,
  time: number,
  strand: number,
  strandCount: number,
  seed: number,
  target: KiwaTargetParams,
  opts: KiwaDrawOpts,
  palette: KiwaPalette,
  dark: boolean,
): void {
  const points = path.pts;
  const rhythm = opts.rhythm;
  const kt = time * target.speed * (1 + (h2(seed, 20 + strand, 2) - 0.5) * 0.7 * rhythm);
  let prev: [number, number] | null = null;
  for (let i = 0; i < points.length; i++) {
    const point = points[i];
    const arc = (point.part & 1) === 1;
    if (!arc && (i & 1)) continue;
    const seen = Math.max(visibility[i], opts.base);
    if (seen < VIS_DRAW) {
      prev = null;
      continue;
    }
    const cw = arc ? target.corner[(point.part - 1) >> 1] * Math.sin(Math.PI * point.cf) * rhythm : 0;
    const macro = vn2(point.s / Math.max(120, path.len * 0.22) + strand * 2.3, kt * 0.03 + 3, seed + 41);
    const amp =
      opts.amp *
      target.ampMul *
      (1 - 0.9 * seen) *
      (0.6 + 0.8 * vn2(point.s / 150, 50 + strand * 3.7, seed + 3)) *
      (1 + cw * 0.8) *
      lerp(1, 0.55 + 0.9 * macro, rhythm);
    let disp =
      (vn2(point.s / 170 + strand * 9.1, kt * 0.22 + strand * 2.3, seed + strand * 101) * 2 - 1) * amp +
      (vn2(point.s / 45 + strand * 4.4, kt * 0.5 + 9, seed + 77) * 2 - 1) * amp * 0.25 * rhythm;
    if (arc) disp *= 0.6;
    const dn =
      vn2(point.s / 110 + strand * 5.3, kt * 0.012 + 7, seed + 17 + strand) * 0.6 +
      vn2(point.s / 330 + strand * 1.7, kt * 0.008 + 3, seed + 19 + strand) * 0.4;
    let dens = (1 - opts.fade) + opts.fade * sstep(0.18, 0.82, dn);
    dens = lerp(dens, 1, seen * 0.35);
    const thr = 0.5 * opts.vanish;
    let pres = sstep(thr - 0.1, thr + 0.1, vn2(point.s / 280 + strand * 3.1, kt * 0.01 + 21, seed + 29));
    pres = lerp(pres, 1, seen * 0.75);
    // 区間が抜けると、線に節目が見える。途切れない濃さにする。
    pres = Math.max(pres, 0.7);
    let alpha = dens * pres * (1 + cw * 0.3) * opts.ink;
    alpha = alpha / Math.pow(strandCount, lerp(0.35, 0.7, seen));
    const x = point.x + point.nx * disp;
    const y = point.y + point.ny * disp;
    if (prev) {
      const hue = h2(seed, strand, 4) * 6.2832 + (vn2(point.s / 400 + strand * 3, time * 0.01, seed + 5) - 0.5) * 0.45;
      // 細い線が重なると、薄い段階ですぐ濃く見える。滲むまで濃さを抑える。
      const seep = Math.pow(seen, 1.8);
      const sharpAlpha = sstep(0.04, 0.7, seen) * alpha * 1.2 * seep;
      const softAlpha = Math.pow(Math.sin(Math.PI * seen), 0.8) * alpha * 0.9 * seep;
      if (softAlpha > VIS_DRAW) {
        soft.beginPath();
        soft.moveTo(prev[0], prev[1]);
        soft.lineTo(x, y);
        soft.strokeStyle = rgbaStr(lineRGB(palette, dark, Math.max(seen, 0.35), hue, opts.tint, false), softAlpha * 1.5);
        soft.lineWidth = BLUR_W;
        soft.lineCap = "round";
        soft.stroke();
      }
      if (sharpAlpha > VIS_DRAW) {
        sharp.beginPath();
        sharp.moveTo(prev[0], prev[1]);
        sharp.lineTo(x, y);
        sharp.strokeStyle = rgbaStr(lineRGB(palette, dark, seen, hue, opts.tint, true), sharpAlpha);
        sharp.lineWidth = SHARP_W;
        sharp.lineCap = "butt";
        sharp.stroke();
      }
    }
    prev = [x, y];
  }
}

/** 段落の枠。amount は残っている度合い（0〜1）。time は speed を掛けた時刻。 */
export function drawGhost(
  soft: CanvasRenderingContext2D,
  sharp: CanvasRenderingContext2D,
  rect: KiwaRect,
  amount: number,
  time: number,
  seed: number,
  opts: Pick<KiwaDrawOpts, "ink" | "tint">,
  palette: KiwaPalette,
  dark: boolean,
): void {
  const env = sstep(0.02, 0.9, amount) * opts.ink;
  const offset = GHOST.offset + GHOST.offsetSpread * h2(seed, 1, 2);
  for (let strand = 0; strand < GHOST.strands; strand++) {
    const box: KiwaRect = {
      left: rect.left - offset - strand * GHOST.ring,
      right: rect.right + offset + strand * GHOST.ring,
      top: rect.top - offset * 0.8 - strand,
      bottom: rect.bottom + offset * 0.8 + strand,
      width: 0,
      height: 0,
    };
    box.width = box.right - box.left;
    box.height = box.bottom - box.top;
    const path = outline("box", box, GHOST.radius);
    let prev: [number, number] | null = null;
    for (let i = 0; i < path.pts.length; i += GHOST.sample) {
      const point = path.pts[i];
      const disp = (vn2(point.s / 130 + strand * 7, time * 0.08 + seed, seed + strand) * 2 - 1) * GHOST.amp;
      const gap = sstep(0.28, 0.5, vn2(point.s / 120 + strand * 4, seed * 0.1, seed + 9));
      const alpha = GHOST.ink * env * gap;
      const x = point.x + point.nx * disp;
      const y = point.y + point.ny * disp;
      if (prev && alpha > VIS_DRAW) {
        const hue = h2(seed, strand, 6) * 6.2832;
        const softColor: Rgb = lineRGB(palette, dark, GHOST.softK, hue, opts.tint, false);
        soft.beginPath();
        soft.moveTo(prev[0], prev[1]);
        soft.lineTo(x, y);
        soft.strokeStyle = rgbaStr(softColor, alpha * GHOST.softGain);
        soft.lineWidth = BLUR_W;
        soft.lineCap = "round";
        soft.stroke();
        if (strand < 2) {
          sharp.beginPath();
          sharp.moveTo(prev[0], prev[1]);
          sharp.lineTo(x, y);
          sharp.strokeStyle = rgbaStr(lineRGB(palette, dark, GHOST.sharpK, hue, opts.tint, true), alpha * GHOST.sharpGain);
          sharp.lineWidth = GHOST.sharpW;
          sharp.lineCap = "butt";
          sharp.stroke();
        }
      }
      prev = [x, y];
    }
  }
}
