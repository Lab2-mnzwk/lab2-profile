import { useSyncExternalStore } from "react";
import { MODE_STORAGE_KEY, THEME_STORAGE_KEY, type ModeId, type ThemeId } from "@/data/themes";
import { MOTION_STORAGE_KEY } from "@/lib/motion";

export type ThemePrefs = {
  theme: ThemeId;
  mode: ModeId;
  motionOff: boolean;
  osReduce: boolean;
};

const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;
let media: MediaQueryList | null = null;

function emit(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (listeners.size === 1) {
    observer = new MutationObserver(emit);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-mode", "data-motion"],
    });
    media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", emit);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      observer?.disconnect();
      observer = null;
      media?.removeEventListener("change", emit);
      media = null;
    }
  };
}

function readTheme(): ThemeId {
  const stored = document.documentElement.dataset.theme;
  if (stored === "enji" || stored === "ao" || stored === "pareidolia") return stored;
  return "plain";
}

function readMode(): ModeId {
  const stored = document.documentElement.dataset.mode;
  if (stored === "light" || stored === "dark") return stored;
  return "system";
}

function readMotionOff(): boolean {
  return document.documentElement.dataset.motion === "off";
}

function readOsReduce(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useThemePrefs(): ThemePrefs {
  const theme = useSyncExternalStore(subscribe, readTheme, (): ThemeId => "plain");
  const mode = useSyncExternalStore(subscribe, readMode, (): ModeId => "system");
  const motionOff = useSyncExternalStore(subscribe, readMotionOff, () => false);
  const osReduce = useSyncExternalStore(subscribe, readOsReduce, () => false);
  return { theme, mode, motionOff, osReduce };
}

export function setTheme(id: ThemeId): void {
  if (id === "plain") {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = id;
  }
  try {
    if (id === "plain") {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, id);
    }
  } catch {
    // 保存に失敗しても表示の切り替えは行う
  }
}

export function setMode(id: ModeId): void {
  if (id === "system") {
    delete document.documentElement.dataset.mode;
  } else {
    document.documentElement.dataset.mode = id;
  }
  try {
    if (id === "system") {
      localStorage.removeItem(MODE_STORAGE_KEY);
    } else {
      localStorage.setItem(MODE_STORAGE_KEY, id);
    }
  } catch {
    // 保存に失敗しても表示の切り替えは行う
  }
}

export function setMotionOff(off: boolean): void {
  if (off) {
    document.documentElement.dataset.motion = "off";
  } else {
    delete document.documentElement.dataset.motion;
  }
  try {
    if (off) {
      localStorage.setItem(MOTION_STORAGE_KEY, "off");
    } else {
      localStorage.removeItem(MOTION_STORAGE_KEY);
    }
  } catch {
    // 保存に失敗しても表示の切り替えは行う
  }
}
