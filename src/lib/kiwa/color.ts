import { LINE_CHROMA_DARK, LINE_CHROMA_FALLOFF } from "./constants";
import { clamp, lerp } from "./noise";

export type Rgb = [number, number, number];

export type KiwaPalette = {
  line: Rgb;
  "ink-subtle": Rgb;
  "ink-muted": Rgb;
  "ink-body": Rgb;
};

/** 強い線は、ダークでは ink-muted、ライトでは ink-body。弱い線は ink-subtle。 */
export function lineRGB(
  palette: KiwaPalette,
  dark: boolean,
  k: number,
  hue: number,
  chroma: number,
  strong: boolean,
): Rgb {
  const base = palette.line;
  const far = strong ? (dark ? palette["ink-muted"] : palette["ink-body"]) : palette["ink-subtle"];
  const mixed: Rgb = [lerp(base[0], far[0], k), lerp(base[1], far[1], k), lerp(base[2], far[2], k)];
  const y = 0.299 * mixed[0] + 0.587 * mixed[1] + 0.114 * mixed[2];
  const ch = chroma * 255 * (1 - LINE_CHROMA_FALLOFF * k) * (dark ? LINE_CHROMA_DARK : 1);
  const i = ch * Math.cos(hue);
  const q = ch * Math.sin(hue);
  return [
    clamp(Math.round(y + 0.956 * i + 0.621 * q), 0, 255),
    clamp(Math.round(y - 0.272 * i - 0.647 * q), 0, 255),
    clamp(Math.round(y - 1.106 * i + 1.703 * q), 0, 255),
  ];
}

export function rgbaStr(color: Rgb, alpha: number): string {
  return `rgba(${color[0]},${color[1]},${color[2]},${clamp(alpha, 0, 1).toFixed(3)})`;
}
