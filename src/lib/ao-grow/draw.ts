import type { AoColors, Rgb } from "./color";
import { bladeOutline, type Blade } from "./sim";

function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

function ease(x: number): number {
  return 1 - (1 - x) * (1 - x);
}

function rgba(color: Rgb, alpha: number): string {
  return `rgba(${color[0]},${color[1]},${color[2]},${clamp(alpha, 0, 1).toFixed(3)})`;
}

/** g は伸びた割合。tau が Infinity のときは伸び切り。 */
export function drawBlade(
  ctx: CanvasRenderingContext2D,
  blade: Blade,
  tau: number,
  colors: AoColors,
  width: number,
  height: number,
): void {
  const g = tau === Infinity ? 1 : ease(clamp(tau / blade.dur, 0, 1));
  if (g <= 0.01) return;
  const points = bladeOutline(blade, width, height, g);
  if (points.length === 0) return;
  ctx.fillStyle = rgba(colors.bladeColor(blade.u, blade.hs), blade.a * (0.5 + 0.5 * g));
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

/** 背景全体が下から青みを帯びる。p は進行（0〜1）、hour はその強さ。 */
export function drawHour(
  ctx: CanvasRenderingContext2D,
  p: number,
  colors: AoColors,
  hour: number,
  width: number,
  height: number,
): void {
  if (!hour) return;
  const q = Math.pow(p, 1.6) * hour;
  const gradient = ctx.createLinearGradient(0, height, 0, 0);
  gradient.addColorStop(0, rgba(colors.blueHour, 0.95 * q));
  gradient.addColorStop(0.55, rgba(colors.blueHour, 0.7 * q));
  gradient.addColorStop(1, rgba(colors.blueHour, 0.4 * q));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}

/** 根元の濃い帯。時間とともに上へ広がる。 */
export function drawWash(
  ctx: CanvasRenderingContext2D,
  p: number,
  colors: AoColors,
  wash: number,
  hmax: number,
  width: number,
  height: number,
): void {
  const band = height * clamp(hmax * 0.95 * (0.35 + 0.65 * p), 0.1, 1);
  const gradient = ctx.createLinearGradient(0, height, 0, height - band);
  const alpha = 0.55 * wash * p;
  gradient.addColorStop(0, rgba(colors.full, alpha));
  gradient.addColorStop(0.45, rgba(colors.full, alpha * 0.42));
  gradient.addColorStop(1, rgba(colors.full, 0));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, height - band, width, band);
}
