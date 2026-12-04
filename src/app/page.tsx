import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { tiers, works } from "@/data/works";
import ThemeMenu from "@/components/ThemeMenu";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export const metadata: Metadata = {
  title: {
    absolute: "Lab_2 | 実務や生活、関心から作るツール・アプリ・サイト",
  },
  description:
    "青森県の南澤健一が、実務や生活、関心をもとに作ったツール・アプリ・サイトを紹介しています。",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Lab_2 | 実務や生活、関心から作るツール・アプリ・サイト",
    description:
      "青森県の南澤健一が、実務や生活、関心をもとに作ったツール・アプリ・サイトを紹介しています。",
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
      <header data-kiwa="bottom" className="sticky top-0 z-50 backdrop-blur-md bg-canvas/80 border-b border-line/80">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-accent hover:text-ink-muted transition-colors"
          >
            Lab_2
          </Link>
          <div className="flex items-center gap-3 sm:gap-4">
            <nav aria-label="ページ内ナビゲーション">
              <ul className="flex items-center space-x-4 sm:space-x-6 text-xs sm:text-sm text-ink-muted">
                <li>
                  <a
                    href="#works"
                    className="hover:text-ink transition-colors"
                  >
                    作ったもの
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
                    href="/profile#contact"
                    className="hover:text-ink transition-colors"
                  >
                    お問い合わせ
                  </Link>
                </li>
              </ul>
            </nav>
            <ThemeMenu />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 sm:py-16 space-y-16 sm:space-y-20">
        {/* Hero */}
        <section id="hero" className="space-y-6 pt-4">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-accent">
            Lab_2
          </h1>
          <div className="space-y-1 text-base sm:text-lg leading-relaxed text-ink-body">
            <p>つくってみたものを置いています。</p>
            <p>
              <Link
                href="/profile"
                className="underline underline-offset-4 decoration-ink-faint hover:text-ink transition-colors"
              >
                南澤健一
              </Link>
              のサイトです。
            </p>
          </div>
        </section>

        {/* ツールとアプリ */}
        <section id="works" className="space-y-6 scroll-mt-20">
          <div data-kiwa="top" className="border-t border-line pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-accent mb-2">
              作ったもの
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
                    <p className="mt-1 text-xs sm:text-sm text-ink-muted">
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
                          data-kiwa="box"
                          className="p-5 sm:p-6 rounded-lg border border-line bg-surface/70 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-base sm:text-lg font-semibold text-accent">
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
                                  ? "bg-badge-bg text-badge-ink border border-badge-line"
                                  : "bg-surface-muted text-ink-muted border border-line",
                              ].join(" ")}
                            >
                              {work.status}
                            </span>
                          </div>

                          <p className="text-xs sm:text-sm leading-relaxed text-ink-muted">
                            {work.description}
                          </p>

                          {work.links && (
                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm">
                              {work.links.map((link) => (
                                <a
                                  key={link.url}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline underline-offset-4 decoration-ink-faint text-ink-muted hover:text-ink transition-colors"
                                >
                                  {link.label}
                                  <span
                                    aria-hidden="true"
                                    className="ml-1 text-sm font-normal text-ink-faint"
                                  >
                                    ↗
                                  </span>
                                  <span className="sr-only">（新しいタブで開きます）</span>
                                </a>
                              ))}
                            </div>
                          )}

                          {(work.demoPassword || work.demoNote) && (
                            <div className="rounded-md bg-surface-muted/70 px-3 py-2 text-xs sm:text-sm text-ink-muted space-y-1">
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
      <footer data-kiwa="top" className="border-t border-line py-8 mt-20">
        <div className="max-w-3xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-subtle">
          <div>© {new Date().getFullYear()} Lab_2. All rights reserved.</div>
          <ThemeSwitcher />
          <Link
            href="/profile"
            className="hover:text-ink transition-colors"
          >
            プロフィール →
          </Link>
        </div>
        <p className="max-w-3xl mx-auto px-6 mt-4 text-xs sm:text-sm text-ink-muted">
          アクセス状況を把握するため、個人を特定しない形でアクセス解析を利用しています。
        </p>
      </footer>
    </div>
  );
}
