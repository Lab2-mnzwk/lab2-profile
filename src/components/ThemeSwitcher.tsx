"use client";

import { modes, themes, type ModeId } from "@/data/themes";
import { setMode, setMotionOff, setTheme, useThemePrefs } from "@/lib/theme-prefs";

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

function MotionChoice({
  motionOff,
  osReduce,
  variant = "inline",
}: {
  motionOff: boolean;
  osReduce: boolean;
  variant?: "inline" | "panel";
}) {
  const stopped = osReduce || motionOff;
  const reduceTitle = osReduce ? "端末の設定で、動きが減らされています" : undefined;
  const choiceClass = (selected: boolean) =>
    [
      "rounded-full px-2 py-0.5 disabled:cursor-not-allowed",
      selected ? "bg-surface-muted text-ink" : "text-ink-subtle hover:text-ink transition-colors",
    ].join(" ");

  return (
    <div
      role="group"
      aria-label="動きの切り替え"
      className={
        variant === "panel"
          ? "flex items-center justify-between gap-2 text-xs"
          : "flex items-center gap-2"
      }
    >
      <span className={variant === "panel" ? "text-ink-subtle" : undefined}>
        {variant === "panel" ? "動き" : "動き："}
      </span>
      <div className="inline-flex items-center rounded-full border border-line p-0.5">
        <button
          type="button"
          aria-pressed={!stopped}
          disabled={osReduce}
          title={reduceTitle}
          onClick={() => setMotionOff(false)}
          className={choiceClass(!stopped)}
        >
          あり
        </button>
        <button
          type="button"
          aria-pressed={stopped}
          disabled={osReduce}
          title={reduceTitle}
          onClick={() => setMotionOff(true)}
          className={choiceClass(stopped)}
        >
          なし
        </button>
      </div>
    </div>
  );
}

export default function ThemeSwitcher({ variant = "inline" }: { variant?: "inline" | "panel" }) {
  const { theme, mode, motionOff, osReduce } = useThemePrefs();

  if (variant === "panel") {
    return (
      <div className="flex flex-col gap-4 text-sm">
        <div role="group" aria-label="色調の切り替え" className="flex flex-col gap-2.5">
          <span className="text-xs font-medium tracking-wide text-ink-subtle">色調</span>
          {themes.map((option) => {
            const selected = theme === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setTheme(option.id)}
                className={[
                  "flex items-start gap-2.5 rounded py-0.5 text-left transition-colors",
                  selected ? "text-ink" : "text-ink-subtle hover:text-ink",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  data-swatch={option.id}
                  className={[
                    "theme-swatch mt-0.5 inline-block h-3.5 w-3.5 shrink-0 rounded-full border border-line",
                    selected ? "ring-1 ring-accent ring-offset-1 ring-offset-surface" : "",
                  ].join(" ")}
                />
                <span className="min-w-0 flex-1">
                  <span className={selected ? "block font-semibold" : "block font-normal"}>
                    {option.label}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-ink-subtle">
                    {option.note}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="space-y-2.5 border-t border-line/70 pt-3">
          <div role="group" aria-label="明るさの切り替え" className="flex items-center justify-between gap-2 text-xs">
            <span className="text-ink-subtle">明暗</span>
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
                    onClick={() => setMode(option.id)}
                    className={
                      selected
                        ? "rounded-full bg-surface-muted p-1 text-ink"
                        : "rounded-full p-1 text-ink-subtle transition-colors hover:text-ink"
                    }
                  >
                    <ModeIcon id={option.id} />
                  </button>
                );
              })}
            </div>
          </div>
          <MotionChoice motionOff={motionOff} osReduce={osReduce} variant="panel" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
      <div role="group" aria-label="色調の切り替え" className="flex items-center gap-2">
        <span>色調：</span>
        <span className="inline-flex items-center gap-3">
          {themes.map((option) => {
            const selected = theme === option.id;
            return (
              <button
                key={option.id}
                type="button"
                title={option.note}
                aria-pressed={selected}
                onClick={() => setTheme(option.id)}
                className={
                  selected
                    ? "text-ink"
                    : "text-ink-subtle hover:text-ink transition-colors"
                }
              >
                <span
                  aria-hidden="true"
                  data-swatch={option.id}
                  className={[
                    "theme-swatch mr-1 inline-block h-3 w-3 rounded-full border border-line align-[-1px]",
                    selected ? "ring-1 ring-accent ring-offset-1 ring-offset-canvas" : "",
                  ].join(" ")}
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
                onClick={() => setMode(option.id)}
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
      <MotionChoice motionOff={motionOff} osReduce={osReduce} />
    </div>
  );
}
