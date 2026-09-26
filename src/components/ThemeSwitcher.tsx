"use client";

import { useEffect, useState } from "react";
import {
  MODE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  modes,
  themes,
  type ModeId,
  type ThemeId,
} from "@/data/themes";

function ModeIcon({ id }: { id: ModeId }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === "light" ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </>
      ) : null}
      {id === "system" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
        </>
      ) : null}
      {id === "dark" ? <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /> : null}
    </svg>
  );
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("plain");
  const [mode, setMode] = useState<ModeId>("system");

  useEffect(() => {
    const storedTheme = document.documentElement.dataset.theme;
    const knownTheme = themes.find((item) => item.id === storedTheme);
    setTheme(knownTheme ? knownTheme.id : "plain");
    const storedMode = document.documentElement.dataset.mode;
    setMode(storedMode === "light" || storedMode === "dark" ? storedMode : "system");
  }, []);

  function selectTheme(id: ThemeId) {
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
    setTheme(id);
  }

  function selectMode(id: ModeId) {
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
    setMode(id);
  }

  return (
    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
      <div role="group" aria-label="見た目の切り替え" className="flex items-center gap-2">
        <span>見た目：</span>
        <span className="inline-flex items-center gap-3">
          {themes.map((option) => {
            const selected = theme === option.id;
            return (
              <button
                key={option.id}
                type="button"
                title={option.note}
                aria-pressed={selected}
                onClick={() => selectTheme(option.id)}
                className={
                  selected
                    ? "text-ink"
                    : "text-ink-subtle hover:text-ink transition-colors"
                }
              >
                <span
                  aria-hidden="true"
                  className={[
                    "inline-block h-3 w-3 rounded-full border border-line align-[-1px] mr-1",
                    selected ? "ring-1 ring-ink ring-offset-1 ring-offset-canvas" : "",
                  ].join(" ")}
                  style={{
                    background: `linear-gradient(135deg, ${option.swatch[0]} 50%, ${option.swatch[1]} 50%)`,
                  }}
                />
                <span className={selected ? "underline underline-offset-4 decoration-ink-faint" : undefined}>
                  {option.label}
                </span>
              </button>
            );
          })}
        </span>
      </div>
      <div role="group" aria-label="明るさの切り替え" className="flex items-center gap-2">
        <span>表示：</span>
        <div className="inline-flex items-center rounded-full border border-line p-0.5">
          {modes.map((option) => {
            const selected = mode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-label={option.label}
                title={option.note}
                aria-pressed={selected}
                onClick={() => selectMode(option.id)}
                className={
                  selected
                    ? "rounded-full p-1 bg-surface-muted text-ink"
                    : "rounded-full p-1 text-ink-subtle hover:text-ink transition-colors"
                }
              >
                <ModeIcon id={option.id} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
