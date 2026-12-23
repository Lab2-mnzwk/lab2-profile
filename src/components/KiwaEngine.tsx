"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { isMotionStopped, subscribeMotion } from "@/lib/motion";
import { buildColors, LAYER_NAMES, type KiwaColors, type LayerName } from "@/lib/kiwa/color";
import { FOCUS_AMOUNT, FOCUS_POS, HUE_STEP, LAYERS, PAD, REACH, SEED_STRIDE, SPEED } from "@/lib/kiwa/constants";
import { drawBokashi, groundClip, targetParams, updateVisibility, type KiwaTargetParams } from "@/lib/kiwa/draw";
import { outline, type KiwaKind, type KiwaRect } from "@/lib/kiwa/outline";

const SCROLL_FOCUS_SECONDS = 2.4;
const SCROLL_FOCUS_STRENGTH = 0.8;
const TOUCH_HOLD_SECONDS = 1;
const FRAME_MS = 30;
const OFFSCREEN = 80;

type Layer = {
  wrap: HTMLDivElement;
  ctx: Record<LayerName, CanvasRenderingContext2D>;
  sx: number;
  sy: number;
  dl: number;
  dt: number;
  w: number;
  h: number;
  dpr: number;
  clip: string;
};

type Target = {
  el: HTMLElement;
  kind: KiwaKind;
  seed: number;
  hue: number;
  params: KiwaTargetParams;
  rv: Float32Array | null;
  layer: Layer | null;
  pinned: boolean;
};

function isDark(): boolean {
  const mode = document.documentElement.dataset.mode;
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function kiwaEnabled(): boolean {
  return !document.documentElement.dataset.theme && !isMotionStopped();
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

function makeLayer(parent: HTMLElement): Layer | null {
  const wrap = document.createElement("div");
  wrap.style.position = "absolute";
  const ctx: Partial<Record<LayerName, CanvasRenderingContext2D>> = {};
  for (const name of LAYER_NAMES) {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return null;
    canvas.style.position = "absolute";
    canvas.style.left = "0";
    canvas.style.top = "0";
    if (LAYERS[name].blur > 0) canvas.style.filter = `blur(${LAYERS[name].blur}px)`;
    wrap.appendChild(canvas);
    ctx[name] = context;
  }
  parent.appendChild(wrap);
  return {
    wrap,
    ctx: ctx as Record<LayerName, CanvasRenderingContext2D>,
    sx: 0,
    sy: 0,
    dl: -1e9,
    dt: -1e9,
    w: 0,
    h: 0,
    dpr: 0,
    clip: "",
  };
}

function layerScale(name: LayerName, dpr: number): number {
  return Math.min(dpr, LAYERS[name].res);
}

function placeLayer(layer: Layer, rect: DOMRect, originLeft: number, originTop: number, dpr: number): KiwaRect {
  const dl = rect.left - originLeft;
  const dt = rect.top - originTop;
  const w = Math.ceil(rect.width) + 2 * PAD + 2;
  const h = Math.ceil(rect.height) + 2 * PAD + 2;
  if (Math.abs(dl - layer.dl) > 0.5 || Math.abs(dt - layer.dt) > 0.5) {
    layer.dl = dl;
    layer.dt = dt;
    layer.sx = Math.floor(dl) - PAD;
    layer.sy = Math.floor(dt) - PAD;
    layer.wrap.style.left = `${layer.sx}px`;
    layer.wrap.style.top = `${layer.sy}px`;
  }
  if (w !== layer.w || h !== layer.h || dpr !== layer.dpr) {
    layer.w = w;
    layer.h = h;
    layer.dpr = dpr;
    layer.wrap.style.width = `${w}px`;
    layer.wrap.style.height = `${h}px`;
    for (const name of LAYER_NAMES) {
      const canvas = layer.ctx[name].canvas;
      const scale = layerScale(name, dpr);
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    }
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

function beginLayer(layer: Layer, clip: string) {
  if (clip !== layer.clip) {
    layer.clip = clip;
    layer.wrap.style.clipPath = clip;
  }
  for (const name of LAYER_NAMES) {
    const ctx = layer.ctx[name];
    const scale = layerScale(name, layer.dpr);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, layer.w, layer.h);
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
    let colors: KiwaColors | null = null;
    let hue = 0;
    let lastTs = 0;
    let lastDraw = 0;
    let clock = 0;
    let fx = 0;
    let fy = 0;
    let fa = 0;
    let px = -1;
    let pointerHoldUntil = -1;
    let py = 0;
    let kx = -1;
    let ky = 0;
    let scrollUntil = -1e9;
    let dpr = 1;
    const targets: Target[] = [];

    const schemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function measureDpr() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
    }

    function readColors() {
      const ink = readChannel("--c-ink-subtle");
      if (ink) colors = buildColors(ink, isDark());
    }

    function stopLoop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function destroyTargets() {
      for (const target of targets) {
        target.layer?.wrap.remove();
      }
      targets.length = 0;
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
      // 作り直した層が空のまま見えないよう、次のフレームで必ず描く
      lastDraw = 0;
      nodes.forEach((el) => {
        const kind = el.dataset.kiwa;
        if (kind !== "top" && kind !== "bottom" && kind !== "box") return;
        const itemSeed = seed + index * SEED_STRIDE;
        targets.push({
          el,
          kind,
          seed: itemSeed,
          hue: hue + index * HUE_STEP,
          params: targetParams(itemSeed),
          rv: null,
          layer: null,
          pinned: pinned(el),
        });
        index += 1;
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
      // 色相の始まりは開くたびに変わる。並びの中では少しずつずれる
      hue = Math.random() * 360;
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
      else {
        readColors();
        arm();
      }
    }

    function focusPoint(ts: number): [number, number, number] | null {
      if (px >= 0) return [px, py, 1];
      if (kx >= 0) return [kx, ky, 1];
      if (ts < scrollUntil) return [window.innerWidth * 0.5, window.innerHeight * 0.45, SCROLL_FOCUS_STRENGTH];
      return null;
    }

    function drawFrame(nowMs: number): boolean {
      if (!colors) return false;
      const ts = nowMs / 1000;
      if (pointerHoldUntil >= 0 && ts >= pointerHoldUntil) {
        pointerHoldUntil = -1;
        px = -1;
      }
      const dt = lastTs ? Math.max(0, Math.min(0.12, ts - lastTs)) : 0.033;
      lastTs = ts;
      // 止まっていた時間は進めない。再開したときに、むらが飛ばない
      clock += dt;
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
        const radius = target.kind === "box" ? radiusOf(target.el) : 0;
        const path = outline(target.kind, local, radius);
        const visibility = updateVisibility(
          path.pts,
          target.rv,
          fx - origin.left - target.layer.sx,
          fy - origin.top - target.layer.sy,
          fa,
          dt,
          REACH,
          target.params,
        );
        target.rv = visibility.values;
        if (visibility.active) anyVisible = true;
        beginLayer(target.layer, groundClip(target.kind, local, radius, target.layer.w, target.layer.h));
        drawBokashi(
          target.layer.ctx,
          target.kind,
          path,
          target.rv,
          clock * SPEED,
          target.seed,
          target.hue,
          colors,
          dark,
        );
      }

      const watching = px >= 0 || kx >= 0 || ts < scrollUntil || fa > 0.002;
      return anyVisible || watching;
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
      pointerHoldUntil = -1;
      px = event.clientX;
      py = event.clientY;
      arm();
    }

    function onPointerDown(event: PointerEvent) {
      if (!active) return;
      pointerHoldUntil = -1;
      px = event.clientX;
      py = event.clientY;
      arm();
    }

    function onPointerUp(event: PointerEvent) {
      if (!active) return;
      if (event.pointerType === "touch" || event.pointerType === "pen") {
        pointerHoldUntil = performance.now() / 1000 + TOUCH_HOLD_SECONDS;
      }
      arm();
    }

    function onPointerClear() {
      if (!active) return;
      if (pointerHoldUntil > performance.now() / 1000) return;
      px = -1;
      pointerHoldUntil = -1;
      arm();
    }

    function onPointerCancel(event: PointerEvent) {
      if (!active) return;
      if ((event.pointerType === "touch" || event.pointerType === "pen") && px >= 0) {
        pointerHoldUntil = performance.now() / 1000 + TOUCH_HOLD_SECONDS;
        arm();
        return;
      }
      onPointerClear();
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
      if (!active) return;
      readColors();
      arm();
    }

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("pointercancel", onPointerCancel, { passive: true });
    document.addEventListener("pointerleave", onPointerClear, { passive: true });
    document.addEventListener("mouseleave", onPointerClear);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    const unsubscribeMotion = subscribeMotion(sync);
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
      unsubscribeMotion();
      schemeQuery.removeEventListener("change", onScheme);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointercancel", onPointerCancel);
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
