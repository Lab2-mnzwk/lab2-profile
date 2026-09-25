import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { tiers, works } from "@/data/works";

export const metadata: Metadata = {
  title: {
    absolute: "Lab_2｜弘前の個人開発（生成AI・Webツール）",
  },
  description:
    "青森県弘前市の南澤健一による個人開発サイト。PDF加工や共有持分の検算など、ブラウザで完結するツールと、不動産・森林の管理アプリを公開しています。生成AIを使ったツールづくりを、無料で一緒に試す取り組みも行っています。",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Lab_2｜弘前の個人開発（生成AI・Webツール）",
    description:
      "青森県弘前市の南澤健一による個人開発サイト。PDF加工や共有持分の検算など、ブラウザで完結するツールと、不動産・森林の管理アプリを公開しています。生成AIを使ったツールづくりを、無料で一緒に試す取り組みも行っています。",
    url: "/",
    siteName: "Lab_2",
    type: "website",
    locale: "ja_JP",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* ヘッダー */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-canvas/80 border-b border-line/80">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-ink hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
          >
            Lab_2
          </Link>
          <nav aria-label="ページ内ナビゲーション">
            <ul className="flex items-center space-x-4 sm:space-x-6 text-xs sm:text-sm text-ink-muted">
              <li>
                <a
                  href="#works"
                  className="hover:text-ink transition-colors"
                >
                  ツールとアプリ
                </a>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="hover:text-ink transition-colors"
                >
                  プロフィール
                </Link>
              </li>
              <li>
                <Link
                  href="/profile#focus"
                  className="hover:text-ink transition-colors"
                >
                  一緒に試す
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 sm:py-16 space-y-16 sm:space-y-20">
        {/* Hero */}
        <section id="hero" className="space-y-6 pt-4">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Lab_2
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-ink-body">
            弘前を拠点にした<Link
              href="/profile"
              className="underline underline-offset-4 decoration-ink-faint hover:text-ink transition-colors"
            >
              南澤健一
            </Link>
            の個人開発等の屋号です。<br />実務や生活の実感を元に制作したものを公開しています。
          </p>
        </section>

        {/* ツールとアプリ */}
        <section id="works" className="space-y-6 scroll-mt-20">
          <div className="border-t border-line pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-ink mb-2">
              ツールとアプリ
            </h2>
            <p className="text-sm text-ink-muted mb-6">
              公開できるものを載せています。
            </p>

            <div className="space-y-10">
              {tiers.map((tier) => (
                <div key={tier.id} className="space-y-4">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-ink">
                      {tier.label}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                      {tier.caption}
                    </p>
                  </div>

                  {works
                    .filter((work) => work.tier === tier.id)
                    .map((work) => {
                      const isPublished = work.status === "公開中";

                      return (
                        <article
                          key={work.slug}
                          className="p-5 sm:p-6 rounded-lg border border-line bg-surface/70 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-base sm:text-lg font-semibold text-ink">
                              {work.url ? (
                                <a
                                  href={work.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline-offset-4 decoration-ink-faint hover:underline"
                                >
                                  {work.name}
                                  <span
                                    aria-hidden="true"
                                    className="ml-1 text-sm font-normal text-ink-faint"
                                  >
                                    ↗
                                  </span>
                                  <span className="sr-only">（新しいタブで開きます）</span>
                                </a>
                              ) : (
                                work.name
                              )}
                            </h4>
                            <span
                              className={[
                                "text-xs px-2 py-0.5 rounded font-medium",
                                isPublished
                                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border dark:border-emerald-800"
                                  : "bg-surface-muted text-ink-muted border border-zinc-200 dark:border-zinc-700",
                              ].join(" ")}
                            >
                              {work.status}
                            </span>
                          </div>

                          <p className="text-xs sm:text-sm leading-relaxed text-ink-muted">
                            {work.description}
                          </p>

                          {(work.demoPassword || work.demoNote) && (
                            <div className="rounded-md bg-zinc-100/70 dark:bg-zinc-800/60 px-3 py-2 text-xs sm:text-sm text-ink-muted space-y-1">
                              {work.demoPassword && (
                                <p>
                                  デモの合言葉：
                                  <span className="font-mono text-ink">
                                    {work.demoPassword}
                                  </span>
                                </p>
                              )}
                              {work.demoNote && <p>{work.demoNote}</p>}
                            </div>
                          )}
                        </article>
                      );
                    })}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* フッター */}
      <footer className="border-t border-line py-8 mt-20">
        <div className="max-w-3xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-subtle">
          <div>© {new Date().getFullYear()} Lab_2. All rights reserved.</div>
          <Link
            href="/profile"
            className="hover:text-ink transition-colors"
          >
            プロフィール →
          </Link>
        </div>
      </footer>
    </div>
  );
}
