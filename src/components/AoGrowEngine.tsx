"use client";

import { useEffect, useRef } from "react";
import { computeAoColors, type AoColors, type AoPalette, type Rgb } from "@/lib/ao-grow/color";
import { AO_DEFAULTS, AO_SCALE, PIXEL_CAP } from "@/lib/ao-grow/constants";
import { drawBlade, drawHour, drawWash } from "@/lib/ao-grow/draw";
import { createAoSim, type AoSim } from "@/lib/ao-grow/sim";

const COLOR_OPTS = {
  wetk: AO_DEFAULTS.wetk,
  lim: AO_DEFAULTS.lim,
  sat: AO_DEFAULTS.sat,
  hue: AO_DEFAULTS.hue,
  blue: AO_DEFAULTS.blue,
};
const SIM_OPTS = {
  rate: AO_DEFAULTS.rate,
  T: AO_DEFAULTS.T,
  hmax: AO_DEFAULTS.hmax,
  dens: AO_DEFAULTS.dens,
  wid: AO_DEFAULTS.wid,
  leaf: AO_DEFAULTS.leaf,
  bend: AO_DEFAULTS.bend,
  vary: AO_DEFAULTS.vary,
  hue: AO_DEFAULTS.hue,
  blue: AO_DEFAULTS.blue,
  depth: AO_DEFAULTS.depth,
  grow: AO_DEFAULTS.grow,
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

function readPalette(): AoPalette | null {
  const canvas = readChannel("--c-canvas");
  const ink = readChannel("--c-ink");
  const body = readChannel("--c-ink-body");
  const muted = readChannel("--c-ink-muted");
  const subtle = readChannel("--c-ink-subtle");
  const accent = readChannel("--c-accent");
  if (!canvas || !ink || !body || !muted || !subtle || !accent) return null;
  return { canvas, ink, "ink-body": body, "ink-muted": muted, "ink-subtle": subtle, accent };
}

export default function AoGrowEngine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const view = canvasRef.current;
    if (!view) return;
    const canvas: HTMLCanvasElement = view;

    let alive = true;
    let active = false;
    let scale = AO_SCALE;
    let width = 0;
    let height = 0;
    let sim: AoSim | null = null;
    let colors: AoColors | null = null;
    let bakedIdx = 0;
    let raf = 0;
    let colorFrame = 0;
    let last = 0;
    const front = document.createElement("canvas");
    const back = document.createElement("canvas");

    function contextOf(target: HTMLCanvasElement): CanvasRenderingContext2D | null {
      return target.getContext("2d");
    }

    function measure(): void {
      width = Math.max(document.documentElement.clientWidth, 320);
      height = Math.max(window.innerHeight, 320);
      scale = AO_SCALE;
      let pw = Math.round(width * scale);
      let ph = Math.round(height * scale);
      while (pw * ph > PIXEL_CAP) {
        scale *= 0.85;
        pw = Math.round(width * scale);
        ph = Math.round(height * scale);
      }
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
        front.width = pw;
        front.height = ph;
        back.width = pw;
        back.height = ph;
      }
    }

    function readColors(): void {
      const palette = readPalette();
      if (!palette) return;
      colors = computeAoColors(palette, isDark(), COLOR_OPTS);
    }

    function paintSettled(ctx: CanvasRenderingContext2D, bladeIndex: number): void {
      if (!sim || !colors) return;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      drawBlade(ctx, sim.blades[bladeIndex], Infinity, colors, width, height);
    }

    function render(): void {
      if (!sim || !colors) return;
      const viewCtx = contextOf(canvas);
      const frontCtx = contextOf(front);
      const backCtx = contextOf(back);
      if (!viewCtx || !frontCtx || !backCtx) return;
      while (
        bakedIdx < sim.blades.length &&
        (sim.simT - sim.blades[bakedIdx].t0 > sim.blades[bakedIdx].done || sim.state === "done")
      ) {
        const blade = sim.blades[bakedIdx];
        paintSettled(blade.back ? backCtx : frontCtx, bakedIdx);
        bakedIdx += 1;
      }
      const progress = sim.progress();
      viewCtx.setTransform(1, 0, 0, 1, 0, 0);
      viewCtx.clearRect(0, 0, canvas.width, canvas.height);
      viewCtx.setTransform(scale, 0, 0, scale, 0, 0);
      drawHour(viewCtx, progress, colors, AO_DEFAULTS.hour, width, height);
      drawWash(viewCtx, progress, colors, AO_DEFAULTS.wash, AO_DEFAULTS.hmax, width, height);
      viewCtx.setTransform(1, 0, 0, 1, 0, 0);
      viewCtx.drawImage(back, 0, 0);
      viewCtx.setTransform(scale, 0, 0, scale, 0, 0);
      for (let i = bakedIdx; i < sim.blades.length; i++) {
        const blade = sim.blades[i];
        if (!blade.back) continue;
        drawBlade(viewCtx, blade, sim.state === "done" ? Infinity : sim.simT - blade.t0, colors, width, height);
      }
      viewCtx.setTransform(1, 0, 0, 1, 0, 0);
      viewCtx.drawImage(front, 0, 0);
      viewCtx.setTransform(scale, 0, 0, scale, 0, 0);
      for (let i = bakedIdx; i < sim.blades.length; i++) {
        const blade = sim.blades[i];
        if (blade.back) continue;
        drawBlade(viewCtx, blade, sim.state === "done" ? Infinity : sim.simT - blade.t0, colors, width, height);
      }
    }

    function rebakeAll(): void {
      if (!sim || !colors) return;
      const frontCtx = contextOf(front);
      const backCtx = contextOf(back);
      if (!frontCtx || !backCtx) return;
      frontCtx.setTransform(1, 0, 0, 1, 0, 0);
      frontCtx.clearRect(0, 0, front.width, front.height);
      backCtx.setTransform(1, 0, 0, 1, 0, 0);
      backCtx.clearRect(0, 0, back.width, back.height);
      const count = sim.state === "done" ? sim.blades.length : bakedIdx;
      for (let i = 0; i < count; i++) paintSettled(sim.blades[i].back ? backCtx : frontCtx, i);
      bakedIdx = count;
      render();
    }

    function finalize(): void {
      if (!sim) return;
      rebakeAll();
    }

    function stopLoop(): void {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function frame(now: number): void {
      raf = 0;
      if (!alive || !active || !sim || sim.state !== "grow") return;
      if (document.hidden) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      sim.step(dt);
      if ((sim.state as "grow" | "done") === "done") {
        finalize();
        return;
      }
      render();
      raf = requestAnimationFrame(frame);
    }

    function arm(): void {
      if (raf || !sim || sim.state !== "grow" || document.hidden || reducedMotion()) return;
      raf = requestAnimationFrame(frame);
    }

    function layoutCheck(): void {
      if (!alive || !active || !sim) return;
      const nextWidth = Math.max(document.documentElement.clientWidth, 320);
      const nextHeight = Math.max(window.innerHeight, 320);
      if (Math.abs(nextWidth - width) <= 8 && Math.abs(nextHeight - height) <= 120) return;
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
      canvas.width = 0;
      canvas.height = 0;
      front.width = 0;
      front.height = 0;
      back.width = 0;
      back.height = 0;
    }

    function begin(): void {
      destroy();
      active = true;
      measure();
      readColors();
      if (!colors) return;
      sim = createAoSim(Math.floor(Math.random() * 1e9), width, height, SIM_OPTS);
      bakedIdx = 0;
      if (reducedMotion()) {
        while (sim.state === "grow") sim.step(0.1);
        finalize();
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function sync(): void {
      const enabled = document.documentElement.dataset.theme === "ao";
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
      while (sim.state === "grow") sim.step(0.1);
      finalize();
    };
    const onVisibility = () => {
      if (!active || !sim || sim.state !== "grow" || reducedMotion()) return;
      if (document.hidden) {
        stopLoop();
        return;
      }
      arm();
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-mode"] });
    scheme.addEventListener("change", onScheme);
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", layoutCheck);
    sync();

    return () => {
      alive = false;
      observer.disconnect();
      scheme.removeEventListener("change", onScheme);
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", layoutCheck);
      destroy();
    };
  }, []);

  return (
    <canvas
      id="ao-grow"
      ref={canvasRef}
      width={0}
      height={0}
      aria-hidden="true"
      style={{ position: "fixed", left: 0, bottom: 0, zIndex: -1, pointerEvents: "none" }}
    />
  );
}
