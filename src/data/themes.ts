// テーマを追加したら layout.tsx のインラインスクリプトの許可リストも更新すること
export type ThemeId = "plain" | "enji" | "ao" | "pareidolia";

export const THEME_STORAGE_KEY = "lab2-theme";

export const themes: { id: ThemeId; label: string; note: string; swatch: [string, string] }[] = [
  { id: "plain", label: "際", note: "罫線と余白だけの見た目。線は、見ている所にだけ現れ、離れるとゆっくり消えます", swatch: ["#FAFAFA", "#18181B"] },
  { id: "enji", label: "臙脂", note: "はじめてのテキストサイトの名前から。開くと、臙脂が紙に染み広がります", swatch: ["#F3E8E2", "#9E3D3F"] },
  { id: "ao", label: "蒼", note: "岩手の山の色から。下から草が茂り、背景がうっすら青みを帯びます", swatch: ["#E6EFEA", "#2F6B4F"] },
  { id: "pareidolia", label: "Pareidolia", note: "色がゆるやかに移ろい、文字が模様に溶けていく見た目（読みにくくなります）", swatch: ["#FFE2E4", "#00705C"] },
];

export type ModeId = "system" | "light" | "dark";

export const MODE_STORAGE_KEY = "lab2-mode";

export const modes: { id: ModeId; label: string; note: string }[] = [
  { id: "light", label: "ライト", note: "明るい表示" },
  { id: "system", label: "自動", note: "端末の設定に合わせる" },
  { id: "dark", label: "ダーク", note: "暗い表示" },
];
