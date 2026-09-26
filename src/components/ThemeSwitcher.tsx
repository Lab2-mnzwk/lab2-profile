"use client";

import { useEffect, useState } from "react";
import { THEME_STORAGE_KEY, themes, type ThemeId } from "@/data/themes";

export default function ThemeSwitcher() {
  const [current, setCurrent] = useState<ThemeId>("plain");

  useEffect(() => {
    const theme = document.documentElement.dataset.theme;
    setCurrent(theme === "enji" ? "enji" : "plain");
  }, []);

  function select(id: ThemeId) {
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
    setCurrent(id);
  }

  return (
    <div role="group" aria-label="見た目の切り替え" className="flex items-center gap-2">
      <span>見た目：</span>
      <span>
        {themes.map((theme, index) => (
          <span key={theme.id}>
            {index > 0 ? " / " : null}
            <button
              type="button"
              title={theme.note}
              aria-pressed={current === theme.id}
              onClick={() => select(theme.id)}
              className={
                current === theme.id
                  ? "text-ink font-semibold"
                  : "text-ink-subtle hover:text-ink transition-colors"
              }
            >
              {theme.label}
            </button>
          </span>
        ))}
      </span>
    </div>
  );
}
