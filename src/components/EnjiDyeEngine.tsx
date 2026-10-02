"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { computeDyeColors, type DyeColors, type DyePalette, type Rgb } from "@/lib/enji-dye/color";
import { DYE_DEFAULTS } from "@/lib/enji-dye/constants";
import { clearMuraCache, drawDrop, paintFlood } from "@/lib/enji-dye/draw";
import { createDyeSim, type DyeSim } from "@/lib/enji-dye/sim";

const PIXEL_CAP = 2.4e6;
const DRAW_OPTS = { rim: DYE_DEFAULTS.rim, spl: DYE_DEFAULTS.spl };
const COLOR_OPTS = {
  wetk: DYE_DEFAULTS.wetk,
  lim: DYE_DEFAULTS.lim,
  sat: DYE_DEFAULTS.sat,
  hue: DYE_DEFAULTS.hue,
  acc: DYE_DEFAULTS.acc,
  negK: DYE_DEFAULTS.negK,
  posK: DYE_DEFAULTS.posK,
};
const SIM_OPTS = {
  rate: DYE_DEFAULTS.rate,
  target: DYE_DEFAULTS.target,
  size: DYE_DEFAULTS.size,
  vary: DYE_DEFAULTS.vary,
  wob: DYE_DEFAULTS.wob,
  hue: DYE_DEFAULTS.hue,
  acc: DYE_DEFAULTS.acc,
  single: DYE_DEFAULTS.single,
  grow: DYE_DEFAULTS.grow,
  negK: DYE_DEFAULTS.negK,
  posK: DYE_DEFAULTS.posK,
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

function readChannel(name: string): Rgb | null {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length < 3 || parts.some((part) => Number.isNaN(part))) return null;
  return [parts[0], parts[1], parts[2]];
}

function readPalette(): DyePalette | null {
  const canvas = readChannel("--c-canvas");
  const ink = readChannel("--c-ink");
  const body = readChannel("--c-ink-body");
  const muted = readChannel("--c-ink-muted");
  const subtle = readChannel("--c-ink-subtle");
  const accent = readChannel("--c-accent");
  if (!canvas || !ink || !body || !muted || !subtle || !accent) return null;
  return { canvas, ink, "ink-body": body, "ink-muted": muted, "ink-subtle": subtle, accent };
}

export default function EnjiDyeEngine() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onPathname = useRef<(() => void) | null>(null);

  useEffect(() => {
    const view = canvasRef.current;
    if (!view) return;
    const canvas: HTMLCanvasElement = view;

    let alive = true;
    let active = false;
    let scale = 0.5;
    let width = 0;
    let height = 0;
    let seed = 0;
    let sim: DyeSim | null = null;
    let colors: DyeColors | null = null;
    let bakedIdx = 0;
    let raf = 0;
    let colorFrame = 0;
    let last = 0;
    const bake = document.createElement("canvas");

    function contextOf(canvas: HTMLCanvasElement): CanvasRenderingContext2D | null {
      return canvas.getContext("2d");
    }

    function measure(): void {
      const root = document.documentElement;
      width = Math.max(root.clientWidth, 320);
      height = Math.max(root.scrollHeight, window.innerHeight);
      scale = 0.5;
      let pw = Math.round(width * scale);
      let ph = Math.round(height * scale);
      while (pw * ph > PIXEL_CAP) {
        scale *= 0.8;
        pw = Math.round(width * scale);
        ph = Math.round(height * scale);
      }
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
        bake.width = pw;
        bake.height = ph;
      }
    }

    function readColors(): void {
      const palette = readPalette();
      if (!palette) return;
      colors = computeDyeColors(palette, isDark(), COLOR_OPTS);
    }

    function drawSettled(ctx: CanvasRenderingContext2D, dropIndex: number): void {
      if (!colors) return;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      drawDrop(ctx, sim!.drops[dropIndex], Infinity, colors, DRAW_OPTS, scale, width, height);
    }

    function render(): void {
      if (!sim || !colors) return;
      const viewCtx = contextOf(canvas);
      const bakeCtx = contextOf(bake);
      if (!viewCtx || !bakeCtx) return;
      while (bakedIdx < sim.drops.length && (sim.simT - sim.drops[bakedIdx].t0 > sim.drops[bakedIdx].done || sim.state === "done")) {
        drawSettled(bakeCtx, bakedIdx);
        sim.drops[bakedIdx].baked = true;
        bakedIdx += 1;
      }
      viewCtx.setTransform(1, 0, 0, 1, 0, 0);
      viewCtx.clearRect(0, 0, canvas.width, canvas.height);
      viewCtx.drawImage(bake, 0, 0);
      viewCtx.setTransform(scale, 0, 0, scale, 0, 0);
      for (let i = bakedIdx; i < sim.drops.length; i++) {
        const drop = sim.drops[i];
        if (!drop.baked) drawDrop(viewCtx, drop, sim.state === "done" ? Infinity : sim.simT - drop.t0, colors, DRAW_OPTS, scale, width, height);
      }
      if (sim.floodQ > 0) paintFlood(viewCtx, colors.wet, sim.floodQ, DYE_DEFAULTS.mura, width, height, seed);
    }

    function rebakeAll(): void {
      if (!sim || !colors) return;
      const bakeCtx = contextOf(bake);
      const viewCtx = contextOf(canvas);
      if (!bakeCtx || !viewCtx) return;
      bakeCtx.setTransform(1, 0, 0, 1, 0, 0);
      bakeCtx.clearRect(0, 0, bake.width, bake.height);
      const count = sim.state === "done" ? sim.drops.length : bakedIdx;
      for (let i = 0; i < count; i++) {
        drawSettled(bakeCtx, i);
        sim.drops[i].baked = true;
      }
      bakedIdx = count;
      if (sim.state === "done") {
        if (sim.floodQ > 0) paintFlood(bakeCtx, colors.wet, sim.floodQ, DYE_DEFAULTS.mura, width, height, seed);
        viewCtx.setTransform(1, 0, 0, 1, 0, 0);
        viewCtx.clearRect(0, 0, canvas.width, canvas.height);
        viewCtx.drawImage(bake, 0, 0);
        return;
      }
      render();
    }

    function finalize(): void {
      if (!sim) return;
      if (DYE_DEFAULTS.target >= 0.99) sim.floodQ = 1;
      rebakeAll();
    }

    function stopLoop(): void {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function frame(now: number): void {
      raf = 0;
      if (!alive || !active || !sim || sim.state !== "rain") return;
      if (document.hidden) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      sim.step(dt);
      if ((sim.state as "rain" | "done") === "done") {
        finalize();
        return;
      }
      render();
      raf = requestAnimationFrame(frame);
    }

    function arm(): void {
      if (raf || !sim || sim.state !== "rain" || document.hidden || reducedMotion()) return;
      raf = requestAnimationFrame(frame);
    }

    function layoutCheck(): void {
      if (!alive || !active || !sim) return;
      const root = document.documentElement;
      const nextWidth = Math.max(root.clientWidth, 320);
      const nextHeight = Math.max(root.scrollHeight, window.innerHeight);
      if (Math.abs(nextWidth - width) <= 8 && Math.abs(nextHeight - height) <= 4) return;
      measure();
      rebakeAll();
    }

    function refreshColors(): void {
      if (colorFrame) cancelAnimationFrame(colorFrame);
      colorFrame = requestAnimationFrame(() => {
        colorFrame = 0;
        if (!alive || !active) return;
        readColors();
        rebakeAll();
      });
    }

    function destroy(): void {
      active = false;
      stopLoop();
      if (colorFrame) cancelAnimationFrame(colorFrame);
      colorFrame = 0;
      sim = null;
      colors = null;
      bakedIdx = 0;
      seed = 0;
      clearMuraCache();
      canvas.width = 0;
      canvas.height = 0;
      bake.width = 0;
      bake.height = 0;
    }

    function begin(): void {
      destroy();
      active = true;
      seed = Math.floor(Math.random() * 1e9);
      measure();
      readColors();
      if (!colors) return;
      sim = createDyeSim(seed, width, height, SIM_OPTS);
      bakedIdx = 0;
      if (reducedMotion()) {
        while (sim.state === "rain") sim.step(0.1);
        finalize();
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function sync(): void {
      const enabled = document.documentElement.dataset.theme === "enji";
      if (!enabled) {
        if (active) destroy();
        return;
      }
      if (!active || !sim) {
        begin();
        return;
      }
      refreshColors();
    }

    onPathname.current = () => {
      layoutCheck();
    };

    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onScheme = () => {
      if (!active) return;
      if (document.documentElement.dataset.mode === "light" || document.documentElement.dataset.mode === "dark") return;
      refreshColors();
    };
    const onMotion = () => {
      if (!active || !sim || sim.state === "done") return;
      if (!reducedMotion()) return;
      stopLoop();
      while (sim.state === "rain") sim.step(0.1);
      finalize();
    };
    const onVisibility = () => {
      if (!active || !sim || sim.state !== "rain" || reducedMotion()) return;
      if (document.hidden) {
        stopLoop();
        return;
      }
      arm();
    };
    const onResize = () => layoutCheck();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-mode"] });
    const box = new ResizeObserver(() => layoutCheck());
    box.observe(document.body);
    scheme.addEventListener("change", onScheme);
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    if (document.fonts?.ready) void document.fonts.ready.then(() => {
      if (alive) layoutCheck();
    });
    sync();

    return () => {
      alive = false;
      onPathname.current = null;
      observer.disconnect();
      box.disconnect();
      scheme.removeEventListener("change", onScheme);
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      destroy();
    };
  }, []);

  useEffect(() => {
    onPathname.current?.();
  }, [pathname]);

  return (
    <canvas
      id="enji-dye"
      ref={canvasRef}
      width={0}
      height={0}
      aria-hidden="true"
      style={{ position: "absolute", left: 0, top: 0, zIndex: -1, pointerEvents: "none" }}
    />
  );
}
