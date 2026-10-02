import { ARC_STEP, LINE_STEP } from "./constants";

export type KiwaKind = "top" | "bottom" | "box";

export type KiwaRect = {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
};

export type OutlinePoint = {
  x: number;
  y: number;
  nx: number;
  ny: number;
  s: number;
  part: number;
  cf: number;
};

export type Outline = {
  pts: OutlinePoint[];
  len: number;
};

export function outline(kind: KiwaKind, rect: KiwaRect, radius: number): Outline {
  const pts: OutlinePoint[] = [];
  if (kind === "top" || kind === "bottom") {
    const y = kind === "top" ? rect.top + 0.5 : rect.bottom - 0.5;
    const length = rect.width;
    const ny = kind === "top" ? -1 : 1;
    for (let i = 0; i <= length; i += LINE_STEP) {
      pts.push({ x: rect.left + i, y, nx: 0, ny, s: i, part: 0, cf: 0 });
    }
    return { pts, len: length };
  }

  const w = rect.width;
  const h = rect.height;
  const rad = Math.min(radius, h / 2, w / 2);
  const arc = (Math.PI * rad) / 2;
  const seg = [w - 2 * rad, arc, h - 2 * rad, arc, w - 2 * rad, arc, h - 2 * rad, arc];
  let length = 0;
  for (const part of seg) length += part;
  let so = 0;
  for (let k = 0; k < 8; k++) {
    const len = seg[k];
    if (len <= 0.01) continue;
    const n = Math.max(1, Math.ceil(len / ((k & 1) ? ARC_STEP : LINE_STEP)));
    for (let j = 0; j < n; j++) {
      const f = j / n;
      let x = 0;
      let y = 0;
      let nx = 0;
      let ny = 0;
      let a = 0;
      if (k === 0) {
        x = rect.left + rad + f * seg[0];
        y = rect.top;
        nx = 0;
        ny = -1;
      } else if (k === 1) {
        a = -Math.PI / 2 + (f * Math.PI) / 2;
        x = rect.right - rad + Math.cos(a) * rad;
        y = rect.top + rad + Math.sin(a) * rad;
        nx = Math.cos(a);
        ny = Math.sin(a);
      } else if (k === 2) {
        x = rect.right;
        y = rect.top + rad + f * seg[2];
        nx = 1;
        ny = 0;
      } else if (k === 3) {
        a = (f * Math.PI) / 2;
        x = rect.right - rad + Math.cos(a) * rad;
        y = rect.bottom - rad + Math.sin(a) * rad;
        nx = Math.cos(a);
        ny = Math.sin(a);
      } else if (k === 4) {
        x = rect.right - rad - f * seg[4];
        y = rect.bottom;
        nx = 0;
        ny = 1;
      } else if (k === 5) {
        a = Math.PI / 2 + (f * Math.PI) / 2;
        x = rect.left + rad + Math.cos(a) * rad;
        y = rect.bottom - rad + Math.sin(a) * rad;
        nx = Math.cos(a);
        ny = Math.sin(a);
      } else if (k === 6) {
        x = rect.left;
        y = rect.bottom - rad - f * seg[6];
        nx = -1;
        ny = 0;
      } else {
        a = Math.PI + (f * Math.PI) / 2;
        x = rect.left + rad + Math.cos(a) * rad;
        y = rect.top + rad + Math.sin(a) * rad;
        nx = Math.cos(a);
        ny = Math.sin(a);
      }
      pts.push({ x, y, nx, ny, s: so + f * len, part: k, cf: f });
    }
    so += len;
  }
  if (pts.length > 0) {
    const first = pts[0];
    pts.push({ x: first.x, y: first.y, nx: first.nx, ny: first.ny, s: length, part: 0, cf: 0 });
  }
  return { pts, len: length };
}
