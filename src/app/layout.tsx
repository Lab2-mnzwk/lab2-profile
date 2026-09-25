import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

export const metadata: Metadata = {
  title: {
    default: "Lab_2",
    template: "%s | Lab_2",
  },
  description:
    "Lab_2（南澤 健一）の個人開発サイト。実務の課題から作った小さなツールを公開しています。",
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
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-line">
        {children}
      </body>
    </html>
  );
}
