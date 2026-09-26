export type ThemeId = "plain" | "enji";

export const THEME_STORAGE_KEY = "lab2-theme";

export const themes: { id: ThemeId; label: string; note: string }[] = [
  { id: "plain", label: "素", note: "いまの見た目" },
  { id: "enji", label: "臙脂", note: "はじめてのテキストサイトの名前から" },
];
