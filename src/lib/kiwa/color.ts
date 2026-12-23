import { oklchToRgb, rgbToOklch, type RgbTuple } from "@/lib/oklch";
import { CHROMA, LAYERS } from "./constants";

export type LayerName = keyof typeof LAYERS;

export const LAYER_NAMES: readonly LayerName[] = ["wide", "mid", "edge"];

const STEPS = 48;

/** 層ごとの、色相を一周する色の表。 */
export type KiwaColors = Record<LayerName, RgbTuple[]>;

/**
 * 明度は ink-subtle に揃え、色相だけを変える。どの色が出ても濃さは同じに見える。
 * 黄〜黄緑は淡いと汚れに見えるので、彩度を抑える。
 */
export function buildColors(ink: RgbTuple, dark: boolean): KiwaColors {
  const L = rgbToOklch(ink)[0];
  const chroma = dark ? CHROMA.dark : CHROMA.light;
  const table = (C: number): RgbTuple[] =>
    Array.from({ length: STEPS }, (_, i) => {
      const hue = (i / STEPS) * 360;
      const d = hue - 100;
      return oklchToRgb(L, C * (1 - 0.5 * Math.exp(-(d * d) / (2 * 28 * 28))), hue);
    });
  return { wide: table(chroma.wide), mid: table(chroma.mid), edge: table(chroma.edge) };
}

export function colorAt(table: readonly RgbTuple[], hue: number): RgbTuple {
  const turn = (((hue / 360) % 1) + 1) % 1;
  return table[Math.floor(turn * STEPS) % STEPS];
}

export function rgbaStr(color: RgbTuple, alpha: number): string {
  return `rgba(${color[0]},${color[1]},${color[2]},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}
