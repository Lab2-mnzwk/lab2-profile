import { colorAt, LAYER_NAMES, rgbaStr, type KiwaColors, type LayerName } from "./color";
import {
  CLEAR_MAX,
  FADE_MAX,
  FADE_MIN,
  GAIN,
  HUE_DRIFT,
  LAYERS,
  REST,
  RISE_MIN,
  RULE_FADE,
  RULE_GAIN,
  TAU_IN,
  VIS_DRAW,
  VIS_SNAP,
} from "./constants";
import { h2, lerp, sstep, vn2 } from "./noise";
import type { KiwaKind, KiwaRect, Outline, OutlinePoint } from "./outline";

export type KiwaTargetParams = {
  /** 立ち上がりの遅さ。TAU_IN と掛けた秒数が、縁に集まるまでの時定数。 */
  rise: number;
  /** 地へほどける時定数（秒）。要素ごとにばらす。 */
  fade: number;
};

export type Visibility = {
  values: Float32Array;
  active: boolean;
};

export function targetParams(seed: number): KiwaTargetParams {
  return {
    rise: RISE_MIN + h2(seed, 21, 6) * (CLEAR_MAX / TAU_IN - RISE_MIN),
    fade: FADE_MIN + h2(seed, 22, 7) * (FADE_MAX - FADE_MIN),
  };
}

/** 点ごとの「見えている度合い」。注目へ近づくと rise の速さで立ち上がり、離れると fade 秒で戻る。 */
export function updateVisibility(
  points: readonly OutlinePoint[],
  current: Float32Array | null,
  focusX: number,
  focusY: number,
  focusAmount: number,
  dt: number,
  reach: number,
  params: KiwaTargetParams,
): Visibility {
  const values = current && current.length === points.length ? current : new Float32Array(points.length);
  const kIn = 1 - Math.exp(-dt / (TAU_IN * params.rise));
  const kOut = 1 - Math.exp(-dt / params.fade);
  const reach2 = reach * reach;
  let active = false;
  for (let i = 0; i < values.length; i++) {
    const dx = points[i].x - focusX;
    const dy = points[i].y - focusY;
    const target = focusAmount > 0 ? Math.exp(-(dx * dx + dy * dy) / reach2) * focusAmount : 0;
    let next = values[i];
    next += (target - next) * (target > next ? kIn : kOut);
    if (next < VIS_SNAP && target === 0) next = 0;
    values[i] = next;
    // REST 以下は見た目が変わらないので、描き続けない
    if (next > REST) active = true;
  }
  return { values, active };
}

/** 面の側を切り落とす clip-path。にじみは地にだけ残り、中の文字に重ならない。 */
export function groundClip(kind: KiwaKind, rect: KiwaRect, radius: number, w: number, h: number): string {
  if (kind === "top") return `inset(0 0 ${h - rect.top - 1}px 0)`;
  if (kind === "bottom") return `inset(${rect.bottom - 1}px 0 0 0)`;
  const { left, top, right, bottom } = rect;
  const r = Math.min(radius, rect.width / 2, rect.height / 2);
  const arc = (x: number, y: number) => `A${r} ${r} 0 0 1 ${x} ${y}`;
  return (
    `path(evenodd,"M0 0H${w}V${h}H0Z M${left + r} ${top}H${right - r}${arc(right, top + r)}` +
    `V${bottom - r}${arc(right - r, bottom)}H${left + r}${arc(left, bottom - r)}V${top + r}${arc(left + r, top)}Z")`
  );
}

/**
 * 片ぼかし。注目で変わるのは濃淡の広がりだけで、境目の位置は動かさない。
 * 離れているあいだは広く淡く、近づくと縁へ集まる。
 */
export function drawBokashi(
  layers: Record<LayerName, CanvasRenderingContext2D>,
  kind: KiwaKind,
  path: Outline,
  visibility: ArrayLike<number>,
  time: number,
  seed: number,
  hue: number,
  colors: KiwaColors,
  dark: boolean,
): void {
  const gain = dark ? GAIN.dark : GAIN.light;
  for (const name of LAYER_NAMES) {
    layers[name].lineWidth = LAYERS[name].w;
    layers[name].lineCap = "butt";
  }
  const points = path.pts;
  const alpha: Record<LayerName, number> = { wide: 0, mid: 0, edge: 0 };
  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1];
    const to = points[i];
    const seen = Math.max(REST, (visibility[i] + visibility[i - 1]) / 2);
    // 濃さのむら。ゆっくり巡り、注目が集まると均される
    const n =
      vn2(to.s / 150, time * 0.05, seed + 7) * 0.65 + vn2(to.s / 47, time * 0.035 + 9, seed + 23) * 0.35;
    let density = lerp(0.12 + 1.35 * sstep(0.22, 0.74, n), 1, seen * 0.55);
    if (kind !== "box") {
      density *= RULE_GAIN * sstep(0, RULE_FADE, to.s) * sstep(0, RULE_FADE, path.len - to.s);
    }
    alpha.wide = gain.wide * lerp(0.62, 1, sstep(0.05, 0.4, seen)) * (1 - 0.8 * sstep(0.3, 0.9, seen));
    alpha.mid = gain.mid * sstep(0.1, 0.4, seen) * (1 - 0.65 * sstep(0.45, 0.95, seen));
    alpha.edge = gain.edge * sstep(0.14, 0.8, seen);
    const pointHue = hue + (vn2(to.s / 260, time * 0.02, seed + 5) - 0.5) * HUE_DRIFT;
    for (const name of LAYER_NAMES) {
      const a = alpha[name] * density;
      if (a < VIS_DRAW) continue;
      const ctx = layers[name];
      ctx.strokeStyle = rgbaStr(colorAt(colors[name], pointHue), a);
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    }
  }
}
