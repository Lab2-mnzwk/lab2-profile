import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { tiers, works, type Work } from "@/data/works";
import ThemeMenu from "@/components/ThemeMenu";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export const metadata: Metadata = {
  title: {
    absolute: "Lab_2 | 実務や生活、関心から作るツール・アプリ・サイト",
  },
  description:
    "実務や生活、関心をもとに個人で制作したサイト・アプリ・ツールを紹介しています。",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Lab_2 | 実務や生活、関心から作るツール・アプリ・サイト",
    description:
      "実務や生活、関心をもとに個人で制作したサイト・アプリ・ツールを紹介しています。",
    url: "/",
    siteName: "Lab_2",
    type: "website",
    locale: "ja_JP",
  },
};

function WorkCard({ work, heading }: { work: Work; heading: "h3" | "h4" }) {
  const Heading = heading;
  const showStatus = work.status !== "公開中" && work.status !== "試作公開";

  return (
    <article
      data-kiwa="box"
      className="p-5 sm:p-6 rounded-lg border border-line bg-surface/70 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Heading className="text-base sm:text-lg font-semibold text-accent">
          {work.url ? (
            <a
              href={work.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-0.5 underline-offset-4 decoration-ink-faint hover:underline"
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
        </Heading>
        {showStatus && (
          <span className="text-xs px-2 py-0.5 rounded font-medium bg-surface-muted text-ink-muted border border-line">
            {work.status}
          </span>
        )}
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
}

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
          </div>
        </section>

        {/* サイト・アプリ・ツール */}
        <section id="works" className="space-y-6 scroll-mt-20">
          <div data-kiwa="top" className="border-t border-line pt-8 space-y-10">
            <nav aria-label="カテゴリ目次">
              <ul className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                {tiers.map((tier) => {
                  const count = works.filter((work) => work.tier === tier.id).length;
                  return (
                    <li key={tier.id}>
                      <a
                        href={`#${tier.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-line bg-surface/60 text-ink-body hover:text-ink hover:border-ink-faint transition-colors"
                      >
                        <span>{tier.label}</span>
                        <span className="text-xs text-ink-subtle tabular-nums">{count}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-12">
              {tiers.map((tier) => {
                const tierWorks = works.filter((work) => work.tier === tier.id);
                return (
                  <div key={tier.id} id={tier.id} className="space-y-6 scroll-mt-20">
                    <div>
                      <h2 className="text-base font-semibold tracking-tight text-ink">
                        {tier.label}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-ink-muted">
                        {tier.caption}
                      </p>
                    </div>

                    {tier.groups ? (
                      <div className="space-y-8">
                        {tier.groups.map((group) => {
                          const groupWorks = tierWorks.filter((work) => work.group === group.id);
                          if (!groupWorks.length) return null;
                          return (
                            <div
                              key={group.id}
                              id={`${tier.id}-${group.id}`}
                              className="space-y-4 scroll-mt-20"
                            >
                              <h3 className="text-xs sm:text-sm font-medium text-ink-subtle">
                                {group.label}
                              </h3>
                              {groupWorks.map((work) => (
                                <WorkCard key={work.slug} work={work} heading="h4" />
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {tierWorks.map((work) => (
                          <WorkCard key={work.slug} work={work} heading="h3" />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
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
