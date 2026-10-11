"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { themes } from "@/data/themes";
import { useThemePrefs } from "@/lib/theme-prefs";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function ThemeMenu() {
  const [open, setOpen] = useState(false);
  const { theme } = useThemePrefs();
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const current = themes.find((item) => item.id === theme) ?? themes[0];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.dataset.themeMenu = "open";
    return () => {
      delete document.documentElement.dataset.themeMenu;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const root = rootRef.current;

    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }

    function onPointerDown(event: PointerEvent) {
      if (!root?.contains(event.target as Node)) setOpen(false);
    }

    function onFocusIn(event: FocusEvent) {
      if (!root?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label="色調と表示の設定"
        aria-expanded={open}
        aria-controls="theme-menu-panel"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 rounded-full p-0 text-xs text-ink-muted transition-colors hover:text-ink sm:w-auto sm:px-1 sm:text-sm"
      >
        <span
          aria-hidden="true"
          className="h-5 w-5 shrink-0 rounded-full"
          style={{
            background: `linear-gradient(135deg, ${current.swatch[0]} 50%, ${current.swatch[1]} 50%)`,
          }}
        />
        <span className="hidden sm:inline">色調</span>
      </button>
      {open ? (
        <div
          id="theme-menu-panel"
          className="absolute right-0 top-full mt-3 w-72 max-w-[calc(100vw-3rem)] rounded-lg border border-line bg-surface p-4 shadow-lg"
        >
          <ThemeSwitcher variant="panel" />
          <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-ink-muted">
            私は赤と緑の見分けが苦手で、色味は確かめきれません。読みやすさは、色味ではなく明るさの差を基準に調整しています。
          </p>
        </div>
      ) : null}
    </div>
  );
}
