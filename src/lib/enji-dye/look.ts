import { DYE_DEFAULTS, ENJI_LOOK_OVERRIDES, ENJI_LOOK_STORAGE_KEY, type EnjiLook } from "./constants";

export function readEnjiLook(): EnjiLook {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.dataset.enjiLook;
    if (attr === "dye" || attr === "lurid" || attr === "now") return attr;
  }
  try {
    const stored = localStorage.getItem(ENJI_LOOK_STORAGE_KEY);
    if (stored === "dye" || stored === "lurid" || stored === "now") return stored;
  } catch {
    /* 保存できない環境では、今の効果のままにする。 */
  }
  return "now";
}

export function writeEnjiLook(look: EnjiLook): void {
  document.documentElement.dataset.enjiLook = look;
  try {
    localStorage.setItem(ENJI_LOOK_STORAGE_KEY, look);
  } catch {
    /* 保存できない環境でも、表示中の切り替えは行う。 */
  }
}

export function enjiLookOpts(look: EnjiLook) {
  const merged = { ...DYE_DEFAULTS, ...ENJI_LOOK_OVERRIDES[look] };
  return {
    draw: { spl: merged.spl, soft: merged.soft },
    color: {
      wetk: merged.wetk,
      lim: merged.lim,
      sat: merged.sat,
      hue: merged.hue,
      acc: merged.acc,
      negK: merged.negK,
      posK: merged.posK,
    },
    sim: {
      rate: merged.rate,
      target: merged.target,
      size: merged.size,
      vary: merged.vary,
      wob: merged.wob,
      hue: merged.hue,
      acc: merged.acc,
      single: merged.single,
      grow: merged.grow,
      negK: merged.negK,
      posK: merged.posK,
    },
  };
}
