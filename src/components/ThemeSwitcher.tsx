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

function MotionSwitch({
  motionOn,
  motionOff,
  osReduce,
}: {
  motionOn: boolean;
  motionOff: boolean;
  osReduce: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={motionOn}
      aria-label="動きを止める"
      disabled={osReduce}
      title={osReduce ? "端末の設定で、動きが減らされています" : undefined}
      onClick={() => setMotionOff(!motionOff)}
      className="inline-flex items-center gap-2 text-ink disabled:cursor-not-allowed"
    >
      <span
        aria-hidden="true"
        className={[
          "inline-flex h-4 w-7 shrink-0 items-center rounded-full border border-line p-0.5",
          motionOn ? "bg-ink" : "bg-surface-muted",
        ].join(" ")}
      >
        <span
          className={[
            "h-3 w-3 rounded-full border border-line bg-surface",
            motionOn ? "translate-x-3" : "translate-x-0",
          ].join(" ")}
        />
      </span>
      動きを止める
    </button>
  );
}

export default function ThemeSwitcher({ variant = "inline" }: { variant?: "inline" | "panel" }) {
  const { theme, mode, motionOff, osReduce } = useThemePrefs();
  const note = themes.find((item) => item.id === theme)?.note ?? "";
  const motionOn = osReduce || motionOff;

  if (variant === "panel") {
    return (
      <div className="flex flex-col gap-4 text-sm">
        <div role="group" aria-label="色調の切り替え" className="flex flex-col gap-3">
          {themes.map((option) => {
            const selected = theme === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setTheme(option.id)}
                className={[
                  "text-left",
                  selected ? "text-ink" : "text-ink-subtle hover:text-ink transition-colors",
                ].join(" ")}
              >
                <span className="inline-flex items-center">
                  <span
                    aria-hidden="true"
                    className={[
                      "inline-block h-3 w-3 rounded-full border border-line mr-2",
                      selected ? "ring-1 ring-ink ring-offset-1 ring-offset-surface" : "",
                    ].join(" ")}
                    style={{
                      background: `linear-gradient(135deg, ${option.swatch[0]} 50%, ${option.swatch[1]} 50%)`,
                    }}
                  />
                  {option.label}
                </span>
                <span className="mt-1 block text-xs text-ink-subtle">{option.note}</span>
              </button>
            );
          })}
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
        <MotionSwitch motionOn={motionOn} motionOff={motionOff} osReduce={osReduce} />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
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
        <MotionSwitch motionOn={motionOn} motionOff={motionOff} osReduce={osReduce} />
      </div>
      <p className="text-xs text-ink-subtle text-center max-w-sm" aria-live="polite">
        {note}
      </p>
    </div>
  );
}
