"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { isMotionStopped, subscribeMotion } from "@/lib/motion";
import {
  buildPalette,
  createPhases,
  paramsAt,
  toTriplet,
  type Palette,
  type Phases,
} from "@/lib/pareidolia/color";
import {
  COLOR_SPEED,
  DISSOLVE_JITTER_SEC,
  DISSOLVE_SEC,
  DRIFT_PERIOD_SEC,
  FIELD_FN,
  FIELD_SOFT,
  FIELD_WC,
  FIELD_WF,
  FIELD_WM,
  HOLD_SEC,
  PRESETS,
} from "@/lib/pareidolia/constants";
import { computeAlphaFields, toMaskUrl } from "@/lib/pareidolia/field";

const TOKENS = [
  "canvas",
  "surface",
  "surface-muted",
  "ink",
  "ink-body",
  "ink-muted",
  "ink-subtle",
  "ink-faint",
  "line",
  "accent",
  "badge-bg",
  "badge-ink",
  "badge-line",
] as const satisfies readonly (keyof Palette)[];

const COLOR_VARS = TOKENS.map((name) => `--c-${name}`);
const MASK_VARS = ["--pm1", "--pm2", "--pm3", "--ps1", "--ps2", "--ps3", "--pt", "--pdur"];
const EXCLUDE = "header, footer, nav, form, button, input, textarea, select, label, [data-keep], .sr-only";

type Mask = { urls: [string, string, string]; sizes: [number, number, number] };
type ModeKey = "light" | "dark";

function modeKey(): ModeKey {
  return isDark() ? "dark" : "light";
}

function isDark(): boolean {
  const mode = document.documentElement.dataset.mode;
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function clearFx(): void {
  document.querySelectorAll<HTMLElement>("[data-fx]").forEach((el) => {
    el.removeAttribute("data-fx");
    el.style.removeProperty("--pd");
    el.style.removeProperty("animation-delay");
  });
  document.querySelectorAll<HTMLElement>("[data-pareidolia-scope]").forEach((el) => {
    el.removeAttribute("data-pareidolia-scope");
    el.classList.remove("is-gazed");
  });
}

function clearVars(): void {
  const root = document.documentElement;
  for (const name of COLOR_VARS) root.style.removeProperty(name);
  for (const name of MASK_VARS) root.style.removeProperty(name);
}

function writePalette(phases: Phases, seconds: number): void {
  const palette = buildPalette(paramsAt(phases, seconds * COLOR_SPEED), isDark());
  const root = document.documentElement;
  for (const name of TOKENS) root.style.setProperty(`--c-${name}`, toTriplet(palette[name]));
}

function writeProgress(elapsedSec: number): void {
  const x = Math.min(1, Math.max(0, (elapsedSec - HOLD_SEC) / DISSOLVE_SEC));
  const pt = 1 - (1 - x) ** 2;
  document.documentElement.style.setProperty("--pt", pt.toFixed(4));
}

function collectTargets(): HTMLElement[] {
  const main = document.querySelector("main");
  if (!main) return [];
  const found = new Set<HTMLElement>();
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.textContent && /\S/.test(node.textContent) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  let node = walker.nextNode();
  while (node) {
    const parent = node.parentElement;
    if (parent && !parent.closest(EXCLUDE)) {
      let current: HTMLElement | null = parent;
      while (current && current !== main) {
        if (getComputedStyle(current).display !== "inline") {
          if (!current.closest(EXCLUDE)) found.add(current);
          break;
        }
        current = current.parentElement;
      }
    }
    node = walker.nextNode();
  }
  const list = [...found];
  return list.filter((el) => !list.some((other) => other !== el && other.contains(el)));
}

function resolveScope(el: HTMLElement, main: HTMLElement): HTMLElement {
  const card = el.closest<HTMLElement>("article, [data-kiwa='box'], #hero");
  if (card && main.contains(card)) return card;
  const parent = el.parentElement;
  if (parent && parent !== main && parent.tagName === "DIV" && parent.children.length <= 3) {
    return parent;
  }
  return el;
}

function applyFx(): void {
  clearFx();
  const main = document.querySelector("main");
  if (!main) return;
  const scopes = new Set<HTMLElement>();
  for (const el of collectTargets()) {
    el.setAttribute("data-fx", "");
    el.style.setProperty("--pd", (Math.random() * DISSOLVE_JITTER_SEC).toFixed(3));
    el.style.animationDelay = `${(-Math.random() * DRIFT_PERIOD_SEC).toFixed(1)}s`;
    scopes.add(resolveScope(el, main));
  }
  scopes.forEach((scope) => {
    scope.setAttribute("data-pareidolia-scope", "");
  });
}

export default function PareidoliaEngine() {
  const pathname = usePathname();
  const veilRef = useRef<HTMLDivElement>(null);
  const onPathname = useRef<(() => void) | null>(null);

  useEffect(() => {
    let active = false;
    let phases: Phases | null = null;
    let colorBase = 0;
    let dissolveBase = 0;
    let hiddenSince: number | null = null;
    let timer: number | null = null;
    let holdUntilMasked = false;
    const masks: Partial<Record<ModeKey, Mask>> = {};
    const pending: Partial<Record<ModeKey, boolean>> = {};

    function setVeilReady(ready: boolean): void {
      const veil = veilRef.current;
      if (!veil) return;
      if (ready) veil.dataset.ready = "true";
      else delete veil.dataset.ready;
    }

    function colorSeconds(now = performance.now()): number {
      return Math.max(0, (now - colorBase) / 1000);
    }

    function dissolveSeconds(now = performance.now()): number {
      return Math.max(0, (now - dissolveBase) / 1000);
    }

    function disarm(): void {
      if (timer != null) window.clearInterval(timer);
      timer = null;
    }

    function tick(): void {
      if (!active || isMotionStopped() || document.hidden || !phases) return;
      const now = performance.now();
      writePalette(phases, colorSeconds(now));
      if (!holdUntilMasked) writeProgress(dissolveSeconds(now));
    }

    function arm(): void {
      if (timer != null || !active || isMotionStopped()) return;
      if (document.hidden) {
        hiddenSince = performance.now();
        return;
      }
      tick();
      timer = window.setInterval(tick, 100);
    }

    function applyMask(mask: Mask): void {
      const root = document.documentElement;
      mask.urls.forEach((url, index) => root.style.setProperty(`--pm${index + 1}`, `url("${url}")`));
      mask.sizes.forEach((size, index) => root.style.setProperty(`--ps${index + 1}`, `${size}px`));
      root.style.setProperty("--pdur", `${DRIFT_PERIOD_SEC}s`);
      setVeilReady(true);
      const scan = holdUntilMasked || document.querySelector("[data-fx]") == null;
      if (holdUntilMasked) {
        if (dissolveSeconds() >= HOLD_SEC) dissolveBase = performance.now();
        holdUntilMasked = false;
        writeProgress(dissolveSeconds());
      }
      if (scan) applyFx();
    }

    function ensureMask(key: ModeKey): void {
      const ready = masks[key];
      if (ready) {
        applyMask(ready);
        return;
      }
      if (pending[key]) return;
      pending[key] = true;
      clearFx();
      setVeilReady(false);
      const run = () => {
        pending[key] = false;
        if (!active || isMotionStopped()) return;
        if (!masks[key]) {
          const preset = PRESETS[key];
          const fields = computeAlphaFields({
            st: preset.st,
            vf: preset.vf,
            fn: FIELD_FN,
            soft: FIELD_SOFT,
            wf: FIELD_WF,
            wm: FIELD_WM,
            wc: FIELD_WC,
            seed: Math.floor(Math.random() * 1e9),
          });
          masks[key] = {
            urls: [
              toMaskUrl(fields.alphas[0], fields.sizes[0]),
              toMaskUrl(fields.alphas[1], fields.sizes[1]),
              toMaskUrl(fields.alphas[2], fields.sizes[2]),
            ],
            sizes: fields.sizes,
          };
        }
        if (modeKey() === key) applyMask(masks[key]!);
      };
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => run(), { timeout: 1000 });
      } else {
        window.setTimeout(run, 50);
      }
    }

    function pauseClocks(now: number): void {
      if (hiddenSince == null) return;
      const delta = now - hiddenSince;
      colorBase += delta;
      dissolveBase += delta;
      hiddenSince = null;
    }

    function start(): void {
      if (active) return;
      active = true;
      phases = null;
      colorBase = 0;
      dissolveBase = performance.now();
      holdUntilMasked = true;
      if (isMotionStopped()) return;
      phases = createPhases();
      colorBase = performance.now();
      document.documentElement.style.setProperty("--pt", "0");
      writePalette(phases, 0);
      arm();
      ensureMask(modeKey());
    }

    function stop(): void {
      active = false;
      phases = null;
      disarm();
      clearVars();
      clearFx();
      setVeilReady(false);
      holdUntilMasked = false;
    }

    function refreshMode(): void {
      if (!active || isMotionStopped() || !phases) return;
      writePalette(phases, colorSeconds());
      ensureMask(modeKey());
    }

    function sync(): void {
      const enabled = document.documentElement.dataset.theme === "pareidolia";
      if (!enabled) {
        stop();
        return;
      }
      if (!active) {
        start();
        return;
      }
      if (isMotionStopped()) {
        disarm();
        clearVars();
        clearFx();
        setVeilReady(false);
        holdUntilMasked = false;
        return;
      }
      if (!phases) {
        phases = createPhases();
        colorBase = performance.now();
        dissolveBase = performance.now();
        holdUntilMasked = true;
        document.documentElement.style.setProperty("--pt", "0");
      }
      writePalette(phases, colorSeconds());
      arm();
      ensureMask(modeKey());
    }

    function onClick(event: MouseEvent): void {
      if (!active || isMotionStopped()) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest("a, button, input, textarea, select, label, #theme-menu-panel")) return;
      const scope = target.closest<HTMLElement>("[data-pareidolia-scope]");
      document.querySelectorAll<HTMLElement>("[data-pareidolia-scope].is-gazed").forEach((el) => {
        if (el !== scope) el.classList.remove("is-gazed");
      });
      if (scope) scope.classList.toggle("is-gazed");
    }

    onPathname.current = () => {
      if (!active || isMotionStopped()) return;
      holdUntilMasked = true;
      document.documentElement.style.setProperty("--pt", "0");
      dissolveBase = performance.now();
      const ready = masks[modeKey()];
      if (ready) applyMask(ready);
      else clearFx();
    };

    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => {
      if (document.documentElement.dataset.mode === "light" || document.documentElement.dataset.mode === "dark") return;
      refreshMode();
    };
    const onMotion = () => sync();
    const onVisibility = () => {
      if (!active || isMotionStopped()) return;
      if (document.hidden) {
        hiddenSince = performance.now();
        disarm();
        return;
      }
      pauseClocks(performance.now());
      arm();
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-mode"] });
    scheme.addEventListener("change", onScheme);
    const unsubscribeMotion = subscribeMotion(onMotion);
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("click", onClick);
    sync();

    return () => {
      onPathname.current = null;
      observer.disconnect();
      scheme.removeEventListener("change", onScheme);
      unsubscribeMotion();
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("click", onClick);
      stop();
    };
  }, []);

  useEffect(() => {
    onPathname.current?.();
  }, [pathname]);

  return <div id="pareidolia-bg-veil" ref={veilRef} aria-hidden="true" />;
}
