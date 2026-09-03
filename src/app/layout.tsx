import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

export const metadata: Metadata = {
  title: "Lab_2 Profile — 自己紹介・活動紹介",
  description:
    "裁判所勤務約22年と家業（不動産・森林管理）の実務課題を背景に、生成AI・Web・データ処理を活用した個人開発やツールの試作を行っています。",
  keywords: [
    "自己紹介",
    "プロフィール",
    "個人開発",
    "データ処理",
    "AI協働開発",
    "実務改善",
    "Lab_2",
  ],
  authors: [{ name: "Lab_2" }],
  openGraph: {
    title: "Lab_2 Profile — 自己紹介・活動紹介",
    description:
      "裁判所勤務約22年と家業の実務課題を背景に、生成AI・Web・データ処理を活用した個人開発やツールの試作を行っています。",
    type: "website",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary",
    title: "Lab_2 Profile — 自己紹介・活動紹介",
    description:
      "裁判所勤務約22年と家業の実務課題を背景に、生成AI・Web・データ処理を活用した個人開発やツールの試作を行っています。",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body className="min-h-screen bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100 selection:bg-zinc-200 dark:selection:bg-zinc-800">
        {children}
      </body>
    </html>
  );
}
