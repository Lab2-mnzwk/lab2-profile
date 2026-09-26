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

function OptionGroup<T extends string>({
  label,
  ariaLabel,
  options,
  current,
  onSelect,
}: {
  label: string;
  ariaLabel: string;
  options: { id: T; label: string; note: string }[];
  current: T;
  onSelect: (id: T) => void;
}) {
  return (
    <div role="group" aria-label={ariaLabel} className="flex items-center gap-2">
      <span>{label}</span>
      <span>
        {options.map((option, index) => (
          <span key={option.id}>
            {index > 0 ? " / " : null}
            <button
              type="button"
              title={option.note}
              aria-pressed={current === option.id}
              onClick={() => onSelect(option.id)}
              className={
                current === option.id
                  ? "text-ink underline underline-offset-4 decoration-ink-faint"
                  : "text-ink-subtle hover:text-ink transition-colors"
              }
            >
              {option.label}
            </button>
          </span>
        ))}
      </span>
    </div>
  );
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("plain");
  const [mode, setMode] = useState<ModeId>("system");

  useEffect(() => {
    const storedTheme = document.documentElement.dataset.theme;
    setTheme(storedTheme === "enji" ? "enji" : "plain");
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
      <OptionGroup
        label="見た目："
        ariaLabel="見た目の切り替え"
        options={themes}
        current={theme}
        onSelect={selectTheme}
      />
      <OptionGroup
        label="表示："
        ariaLabel="明るさの切り替え"
        options={modes}
        current={mode}
        onSelect={selectMode}
      />
    </div>
  );
}
