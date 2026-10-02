"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  FOCUS_AMOUNT,
  FOCUS_POS,
  GHOST,
  KIWA_DEFAULTS,
  PAD,
  SEED_STRIDE,
  TAU_OUT_DIV,
  VIS_DRAW,
} from "@/lib/kiwa/constants";
import type { KiwaPalette } from "@/lib/kiwa/color";
import type { KiwaDrawOpts, KiwaTargetParams } from "@/lib/kiwa/draw";
import { drawGhost, drawStrand, targetParams, updateVisibility } from "@/lib/kiwa/draw";
import { h2 } from "@/lib/kiwa/noise";
import type { KiwaKind, KiwaRect } from "@/lib/kiwa/outline";
import { outline } from "@/lib/kiwa/outline";

const DRAW_OPTS: KiwaDrawOpts = {
  amp: KIWA_DEFAULTS.amp,
  fade: KIWA_DEFAULTS.fade,
  vanish: KIWA_DEFAULTS.vanish,
  tint: KIWA_DEFAULTS.tint,
  rhythm: KIWA_DEFAULTS.rhythm,
  base: KIWA_DEFAULTS.base,
  ink: KIWA_DEFAULTS.ink,
};

/** 試作の当たり判定。定数には無く、描画ループ側の値。 */
const HOVER_INTERVAL = 0.08;
const HOVER_PAD_X = 6;
const HOVER_PAD_Y = 4;
const SCROLL_FOCUS_SECONDS = 1.4;
const SCROLL_FOCUS_STRENGTH = 0.8;
const FRAME_MS = 30;
const OFFSCREEN = 80;

type Layer = {
  soft: HTMLCanvasElement;
  sharp: HTMLCanvasElement;
  softCtx: CanvasRenderingContext2D;
  sharpCtx: CanvasRenderingContext2D;
  sx: number;
  sy: number;
  dl: number;
  dt: number;
  w: number;
  h: number;
  dpr: number;
  clear: boolean;
  filter: string | null;
};

type Target = {
  el: HTMLElement;
  kind: KiwaKind;
  seed: number;
  params: KiwaTargetParams;
  rv: Float32Array | null;
  layer: Layer | null;
  pinned: boolean;
};

type Ghost = {
  el: HTMLElement;
  amount: number;
  seed: number;
  layer: Layer;
  pinned: boolean;
};

function isDark(): boolean {
  const mode = document.documentElement.dataset.mode;
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function reducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function kiwaEnabled(): boolean {
  return !document.documentElement.dataset.theme && !reducedMotion();
}

function pinned(el: HTMLElement): boolean {
  for (let node: HTMLElement | null = el; node && node !== document.documentElement; node = node.parentElement) {
    const position = getComputedStyle(node).position;
    if (position === "sticky" || position === "fixed") return true;
  }
  return false;
}

function radiusOf(el: HTMLElement): number {
  const value = parseFloat(getComputedStyle(el).borderTopLeftRadius);
  return Number.isNaN(value) ? 12 : value;
}

function readChannel(name: string): [number, number, number] | null {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length !== 3 || parts.some((part) => Number.isNaN(part))) return null;
  return [parts[0], parts[1], parts[2]];
}

function readPalette(): KiwaPalette | null {
  const line = readChannel("--c-line");
  const subtle = readChannel("--c-ink-subtle");
  const muted = readChannel("--c-ink-muted");
  const body = readChannel("--c-ink-body");
  if (!line || !subtle || !muted || !body) return null;
  return { line, "ink-subtle": subtle, "ink-muted": muted, "ink-body": body };
}

function makeLayer(parent: HTMLElement): Layer | null {
  const soft = document.createElement("canvas");
  const sharp = document.createElement("canvas");
  soft.style.position = "absolute";
  sharp.style.position = "absolute";
  soft.style.pointerEvents = "none";
  sharp.style.pointerEvents = "none";
  const softCtx = soft.getContext("2d");
  const sharpCtx = sharp.getContext("2d");
  if (!softCtx || !sharpCtx) {
    soft.remove();
    sharp.remove();
    return null;
  }
  parent.appendChild(soft);
  parent.appendChild(sharp);
  return {
    soft,
    sharp,
    softCtx,
    sharpCtx,
    sx: 0,
    sy: 0,
    dl: -1e9,
    dt: -1e9,
    w: 0,
    h: 0,
    dpr: 0,
    clear: true,
    filter: null,
  };
}

function dropLayer(layer: Layer) {
  layer.soft.remove();
  layer.sharp.remove();
}

function placeLayer(layer: Layer, rect: DOMRect, originLeft: number, originTop: number, dpr: number): KiwaRect {
  const dl = rect.left - originLeft;
  const dt = rect.top - originTop;
  const w = Math.ceil(rect.width) + 2 * PAD + 2;
  const h = Math.ceil(rect.height) + 2 * PAD + 2;
  const dprChanged = layer.dpr !== dpr;
  if (Math.abs(dl - layer.dl) > 0.5 || Math.abs(dt - layer.dt) > 0.5 || w !== layer.w || h !== layer.h || dprChanged) {
    layer.dl = dl;
    layer.dt = dt;
    layer.sx = Math.floor(dl) - PAD;
    layer.sy = Math.floor(dt) - PAD;
    layer.dpr = dpr;
    if (w !== layer.w || h !== layer.h || dprChanged || layer.soft.width === 0) {
      layer.w = w;
      layer.h = h;
      const bitmapW = Math.round(w * dpr);
      const bitmapH = Math.round(h * dpr);
      layer.soft.width = bitmapW;
      layer.soft.height = bitmapH;
      layer.sharp.width = bitmapW;
      layer.sharp.height = bitmapH;
      layer.soft.style.width = `${w}px`;
      layer.soft.style.height = `${h}px`;
      layer.sharp.style.width = `${w}px`;
      layer.sharp.style.height = `${h}px`;
      layer.clear = true;
    }
    layer.soft.style.left = `${layer.sx}px`;
    layer.soft.style.top = `${layer.sy}px`;
    layer.sharp.style.left = `${layer.sx}px`;
    layer.sharp.style.top = `${layer.sy}px`;
  }
  const left = layer.dl - layer.sx;
  const top = layer.dt - layer.sy;
  return {
    left,
    top,
    right: left + rect.width,
    bottom: top + rect.height,
    width: rect.width,
    height: rect.height,
  };
}

function clearLayer(layer: Layer) {
  if (layer.clear) return;
  layer.softCtx.setTransform(layer.dpr, 0, 0, layer.dpr, 0, 0);
  layer.softCtx.clearRect(0, 0, layer.w, layer.h);
  layer.sharpCtx.setTransform(layer.dpr, 0, 0, layer.dpr, 0, 0);
  layer.sharpCtx.clearRect(0, 0, layer.w, layer.h);
  layer.clear = true;
}

function beginLayer(layer: Layer) {
  clearLayer(layer);
  layer.clear = false;
  const filter = KIWA_DEFAULTS.blur > 0 ? `blur(${KIWA_DEFAULTS.blur}px)` : "none";
  if (layer.filter !== filter) {
    layer.soft.style.filter = filter;
    layer.filter = filter;
  }
}

export default function KiwaEngine() {
  const pathname = usePathname();
  const docRef = useRef<HTMLDivElement>(null);
  const fixedRef = useRef<HTMLDivElement>(null);
  const recollectRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const docNode = docRef.current;
    const fixedNode = fixedRef.current;
    if (!docNode || !fixedNode) return;
    const doc: HTMLDivElement = docNode;
    const fixed: HTMLDivElement = fixedNode;

    let alive = true;
    let active = false;
    let raf = 0;
    let seed = Math.floor(Math.random() * 100000);
    let palette: KiwaPalette | null = null;
    let lastTs = 0;
    let lastDraw = 0;
    let clock = 0;
    let fx = 0;
    let fy = 0;
    let fa = 0;
    let px = -1;
    let py = 0;
    let kx = -1;
    let ky = 0;
    let scrollUntil = -1e9;
    let hovEl: HTMLElement | null = null;
    let hovSince = 0;
    let lastHovCalc = -1;
    let dpr = 1;
    const targets: Target[] = [];
    const ghosts: Ghost[] = [];

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const schemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function measureDpr() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
    }

    function readColors() {
      const next = readPalette();
      if (next) palette = next;
    }

    function stopLoop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function destroyTargets() {
      for (const target of targets) {
        if (target.layer) dropLayer(target.layer);
      }
      targets.length = 0;
      for (const ghost of ghosts) dropLayer(ghost.layer);
      ghosts.length = 0;
      hovEl = null;
    }

    function containerFor(isPinned: boolean): HTMLElement {
      return isPinned ? fixed : doc;
    }

    function originFor(isPinned: boolean): { left: number; top: number } {
      if (isPinned) return { left: 0, top: 0 };
      const rect = doc.getBoundingClientRect();
      return { left: rect.left, top: rect.top };
    }

    function collect() {
      destroyTargets();
      if (!active) return;
      const nodes = document.querySelectorAll<HTMLElement>("[data-kiwa]");
      let index = 0;
      nodes.forEach((el) => {
        const kind = el.dataset.kiwa;
        if (kind !== "top" && kind !== "bottom" && kind !== "box") return;
        const itemSeed = seed + index * SEED_STRIDE;
        index += 1;
        targets.push({
          el,
          kind,
          seed: itemSeed,
          params: targetParams(itemSeed, KIWA_DEFAULTS.rhythm, KIWA_DEFAULTS.strands),
          rv: null,
          layer: null,
          pinned: pinned(el),
        });
      });
    }

    function arm() {
      if (!alive || !active || document.hidden || raf !== 0) return;
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      active = false;
      stopLoop();
      destroyTargets();
      delete document.documentElement.dataset.kiwa;
    }

    function begin() {
      active = true;
      document.documentElement.dataset.kiwa = "on";
      seed = Math.floor(Math.random() * 100000);
      lastTs = 0;
      lastDraw = 0;
      fa = 0;
      readColors();
      collect();
      arm();
    }

    function sync() {
      if (!kiwaEnabled()) {
        stop();
        return;
      }
      if (!active) begin();
      else readColors();
    }

    function focusPoint(ts: number): [number, number, number] | null {
      if (px >= 0) return [px, py, 1];
      if (kx >= 0) return [kx, ky, 1];
      if (ts < scrollUntil) return [window.innerWidth * 0.5, window.innerHeight * 0.45, SCROLL_FOCUS_STRENGTH];
      return null;
    }

    function blockAt(x: number, y: number): HTMLElement | null {
      const main = document.querySelector("main");
      if (!main) return null;
      let best: HTMLElement | null = null;
      let area = Infinity;
      main.querySelectorAll("p, ul, ol, h1, h2").forEach((node) => {
        if (!(node instanceof HTMLElement)) return;
        if (node.closest('[data-kiwa="top"], [data-kiwa="bottom"], [data-kiwa="box"], header, footer, nav, form, [data-keep], button, a')) return;
        const rect = node.getBoundingClientRect();
        if (rect.width < 40) return;
        if (x < rect.left - HOVER_PAD_X || x > rect.right + HOVER_PAD_X) return;
        if (y < rect.top - HOVER_PAD_Y || y > rect.bottom + HOVER_PAD_Y) return;
        const size = rect.width * rect.height;
        if (size < area) {
          area = size;
          best = node;
        }
      });
      return best;
    }

    function ghostFor(el: HTMLElement): Ghost | null {
      const found = ghosts.find((ghost) => ghost.el === el);
      if (found) return found;
      const isPinned = pinned(el);
      const layer = makeLayer(containerFor(isPinned));
      if (!layer) return null;
      const ghost: Ghost = {
        el,
        amount: 0,
        seed: Math.floor(h2(ghosts.length + Math.floor(performance.now() / 100), 7, 3) * 1e5),
        layer,
        pinned: isPinned,
      };
      ghosts.push(ghost);
      return ghost;
    }

    function drawFrame(nowMs: number): boolean {
      if (!palette) return false;
      const colors = palette;
      const ts = nowMs / 1000;
      const dt = lastTs ? Math.max(0, Math.min(0.12, ts - lastTs)) : 0.033;
      lastTs = ts;
      clock = ts;
      const focus = focusPoint(ts);
      if (focus) {
        if (fa < 0.02) {
          fx = focus[0];
          fy = focus[1];
        } else {
          const follow = 1 - Math.exp(-dt / FOCUS_POS);
          fx += (focus[0] - fx) * follow;
          fy += (focus[1] - fy) * follow;
        }
      }
      const strength = focus ? focus[2] : 0;
      fa += (strength - fa) * (1 - Math.exp(-dt / FOCUS_AMOUNT));
      if (strength === 0 && fa < 0.002) fa = 0;

      measureDpr();
      const viewH = window.innerHeight;
      const dark = isDark();
      let anyVisible = false;

      for (const target of targets) {
        if (!target.el.isConnected) continue;
        const rect = target.el.getBoundingClientRect();
        if (rect.bottom < -OFFSCREEN || rect.top > viewH + OFFSCREEN) continue;
        if (!target.layer) {
          target.layer = makeLayer(containerFor(target.pinned));
          if (!target.layer) continue;
        }
        const origin = originFor(target.pinned);
        const local = placeLayer(target.layer, rect, origin.left, origin.top, dpr);
        const path = outline(target.kind, local, target.kind === "box" ? radiusOf(target.el) : 0);
        const visibility = updateVisibility(
          path.pts,
          target.rv,
          fx - origin.left - target.layer.sx,
          fy - origin.top - target.layer.sy,
          fa,
          dt,
          KIWA_DEFAULTS.R,
          KIWA_DEFAULTS.out,
          false,
        );
        target.rv = visibility.values;
        if (visibility.active) anyVisible = true;
        if (!visibility.active && KIWA_DEFAULTS.base === 0) {
          clearLayer(target.layer);
          continue;
        }
        beginLayer(target.layer);
        target.layer.softCtx.setTransform(target.layer.dpr, 0, 0, target.layer.dpr, 0, 0);
        target.layer.sharpCtx.setTransform(target.layer.dpr, 0, 0, target.layer.dpr, 0, 0);
        const count = Math.min(Math.round(KIWA_DEFAULTS.strands), target.params.kStrands);
        const time = clock * KIWA_DEFAULTS.speed;
        for (let strand = 0; strand < count; strand++) {
          drawStrand(
            target.layer.softCtx,
            target.layer.sharpCtx,
            path,
            target.rv,
            time,
            strand,
            count,
            target.seed,
            target.params,
            DRAW_OPTS,
            colors,
            dark,
          );
        }
      }

      if (px >= 0) {
        if (ts - lastHovCalc > HOVER_INTERVAL) {
          const hover = blockAt(px, py);
          lastHovCalc = ts;
          if (hover !== hovEl) {
            hovEl = hover;
            hovSince = ts;
          }
        }
      } else {
        hovEl = null;
      }
      const want = hovEl && ts - hovSince > GHOST.hold ? hovEl : null;
      if (want) ghostFor(want);
      const tauOut = KIWA_DEFAULTS.out / TAU_OUT_DIV;
      for (let i = ghosts.length - 1; i >= 0; i--) {
        const ghost = ghosts[i];
        if (!ghost.el.isConnected) {
          dropLayer(ghost.layer);
          ghosts.splice(i, 1);
          continue;
        }
        const goal = ghost.el === want ? 1 : 0;
        const tau = goal > ghost.amount ? GHOST.rise : tauOut;
        ghost.amount += (goal - ghost.amount) * (1 - Math.exp(-dt / tau));
        if (goal === 0 && ghost.amount < VIS_DRAW) {
          dropLayer(ghost.layer);
          ghosts.splice(i, 1);
          continue;
        }
        const rect = ghost.el.getBoundingClientRect();
        if (rect.bottom < -OFFSCREEN || rect.top > viewH + OFFSCREEN) continue;
        const origin = originFor(ghost.pinned);
        const local = placeLayer(ghost.layer, rect, origin.left, origin.top, dpr);
        beginLayer(ghost.layer);
        ghost.layer.softCtx.setTransform(ghost.layer.dpr, 0, 0, ghost.layer.dpr, 0, 0);
        ghost.layer.sharpCtx.setTransform(ghost.layer.dpr, 0, 0, ghost.layer.dpr, 0, 0);
        drawGhost(
          ghost.layer.softCtx,
          ghost.layer.sharpCtx,
          local,
          ghost.amount,
          clock * KIWA_DEFAULTS.speed,
          ghost.seed,
          DRAW_OPTS,
          colors,
          dark,
        );
      }

      const watching = px >= 0 || kx >= 0 || ts < scrollUntil || fa > 0.002;
      return anyVisible || watching || ghosts.length > 0;
    }

    function frame(nowMs: number) {
      if (!alive || !active || document.hidden) {
        raf = 0;
        return;
      }
      if (nowMs - lastDraw < FRAME_MS) {
        raf = requestAnimationFrame(frame);
        return;
      }
      lastDraw = nowMs;
      const keep = drawFrame(nowMs);
      if (keep && alive && active && !document.hidden) raf = requestAnimationFrame(frame);
      else raf = 0;
    }

    function onPointerMove(event: PointerEvent) {
      if (!active) return;
      px = event.clientX;
      py = event.clientY;
      arm();
    }

    function onPointerDown(event: PointerEvent) {
      if (!active) return;
      px = event.clientX;
      py = event.clientY;
      arm();
    }

    function onPointerUp(event: PointerEvent) {
      if (!active) return;
      if (event.pointerType === "touch" || event.pointerType === "pen") px = -1;
      arm();
    }

    function onPointerClear() {
      if (!active) return;
      px = -1;
      arm();
    }

    function onFocusIn(event: FocusEvent) {
      if (!active) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const rect = target.getBoundingClientRect();
      kx = rect.left + rect.width / 2;
      ky = rect.top + rect.height / 2;
      arm();
    }

    function onFocusOut() {
      if (!active) return;
      kx = -1;
      arm();
    }

    function onScroll() {
      if (!active) return;
      scrollUntil = performance.now() / 1000 + SCROLL_FOCUS_SECONDS;
      arm();
    }

    function onResize() {
      if (!active) return;
      measureDpr();
      collect();
      arm();
    }

    function onVisibility() {
      if (document.hidden) {
        stopLoop();
        return;
      }
      arm();
    }

    function onScheme() {
      const mode = document.documentElement.dataset.mode;
      if (mode === "light" || mode === "dark") return;
      if (active) readColors();
    }

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("pointercancel", onPointerClear, { passive: true });
    document.addEventListener("pointerleave", onPointerClear, { passive: true });
    document.addEventListener("mouseleave", onPointerClear);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", sync);
    schemeQuery.addEventListener("change", onScheme);

    const themeObserver = new MutationObserver(sync);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-mode"] });

    const bodyObserver = new ResizeObserver(() => {
      if (!active) return;
      collect();
      arm();
    });
    bodyObserver.observe(document.body);

    void document.fonts.ready.then(() => {
      if (!alive || !active) return;
      collect();
      arm();
    });

    recollectRef.current = () => {
      if (!active) return;
      collect();
      arm();
    };

    sync();

    return () => {
      alive = false;
      recollectRef.current = null;
      stop();
      themeObserver.disconnect();
      bodyObserver.disconnect();
      motionQuery.removeEventListener("change", sync);
      schemeQuery.removeEventListener("change", onScheme);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointercancel", onPointerClear);
      document.removeEventListener("pointerleave", onPointerClear);
      document.removeEventListener("mouseleave", onPointerClear);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    recollectRef.current?.();
  }, [pathname]);

  return (
    <>
      <div
        id="kiwa-doc"
        ref={docRef}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 5 }}
      />
      <div
        id="kiwa-fixed"
        ref={fixedRef}
        aria-hidden="true"
        style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 60 }}
      />
    </>
  );
}
