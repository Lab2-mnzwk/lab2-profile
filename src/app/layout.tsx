import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import AoGrowEngine from "@/components/AoGrowEngine";
import KiwaEngine from "@/components/KiwaEngine";
import EnjiDyeEngine from "@/components/EnjiDyeEngine";
import PareidoliaEngine from "@/components/PareidoliaEngine";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://lab-2.jp"),
  title: {
    default: "Lab_2｜実務や生活、関心から作るツール・アプリ・サイト",
    template: "%s | Lab_2",
  },
  description:
    "個人制作のサイト・アプリ・ツールを置いています。情報を整理して公開するサイト、不動産・森林の管理アプリ、PDF加工や共有持分の検算などブラウザで完結するツールを公開しています。",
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
    <html lang="ja" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var d=document.documentElement,t=localStorage.getItem("lab2-theme"),m=localStorage.getItem("lab2-mode"),motion=localStorage.getItem("lab2-motion");if(["enji","ao","pareidolia"].indexOf(t)>-1){d.dataset.theme=t;}if(m==="light"||m==="dark"){d.dataset.mode=m;}if(motion==="off"){d.dataset.motion="off";}if(["enji","ao","pareidolia"].indexOf(t)<0&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&motion!=="off"){d.dataset.kiwa="on";}}catch(e){}` }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-line">
        {children}
        <PareidoliaEngine />
        <EnjiDyeEngine />
        <AoGrowEngine />
        <KiwaEngine />
        <Analytics />
      </body>
    </html>
  );
}
