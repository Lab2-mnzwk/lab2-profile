// テーマを追加したら layout.tsx のインラインスクリプトの許可リストも更新すること
export type ThemeId = "plain" | "enji" | "ao" | "pareidolia";

export const THEME_STORAGE_KEY = "lab2-theme";

export const themes: { id: ThemeId; label: string; note: string }[] = [
  { id: "plain", label: "際", note: "輪郭が微かに揺らぐ" },
  { id: "enji", label: "臙脂", note: "地に色が滲む" },
  { id: "ao", label: "蒼", note: "下から静かに茂る" },
  { id: "pareidolia", label: "Pareidolia", note: "文字が模様へ溶ける（読みにくくなります）" },
];

export type ModeId = "system" | "light" | "dark";

export const MODE_STORAGE_KEY = "lab2-mode";

export const modes: { id: ModeId; label: string; note: string }[] = [
  { id: "light", label: "ライト", note: "明るい表示" },
  { id: "system", label: "自動", note: "端末の設定に合わせる" },
  { id: "dark", label: "ダーク", note: "暗い表示" },
];
