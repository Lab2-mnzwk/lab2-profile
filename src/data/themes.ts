// テーマを追加したら layout.tsx のインラインスクリプトの許可リストも更新すること
export type ThemeId = "plain" | "enji" | "ao";

export const THEME_STORAGE_KEY = "lab2-theme";

export const themes: { id: ThemeId; label: string; note: string; swatch: [string, string] }[] = [
  { id: "plain", label: "際", note: "罫線と余白だけの見た目", swatch: ["#FAFAFA", "#18181B"] },
  { id: "enji", label: "臙脂", note: "はじめてのテキストサイトの名前から", swatch: ["#F6F1EA", "#9E3D3F"] },
  { id: "ao", label: "蒼", note: "岩手の山の色から", swatch: ["#EEF2F0", "#2E5E5A"] },
];

export type ModeId = "system" | "light" | "dark";

export const MODE_STORAGE_KEY = "lab2-mode";

export const modes: { id: ModeId; label: string; note: string }[] = [
  { id: "light", label: "ライト", note: "明るい表示" },
  { id: "system", label: "自動", note: "端末の設定に合わせる" },
  { id: "dark", label: "ダーク", note: "暗い表示" },
];
