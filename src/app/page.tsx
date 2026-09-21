import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { tiers, works } from "@/data/works";

export const metadata: Metadata = {
  title: {
    absolute: "Lab_2",
  },
  description:
    "Lab_2（南澤 健一）の個人開発サイト。",
};

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* ヘッダー */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-zinc-50/80 dark:bg-zinc-950/80 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
          >
            Lab_2
          </Link>
          <nav aria-label="ページ内ナビゲーション">
            <ul className="flex items-center space-x-4 sm:space-x-6 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <a
                  href="#works"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  作ったもの
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  このサイトについて
                </a>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  プロフィール
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 sm:py-16 space-y-16 sm:space-y-20">
        {/* Hero */}
        <section id="hero" className="space-y-6 pt-4">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Lab_2
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            南澤健一の個人開発サイトです。実務や生活の中で感じた課題から作った小さなツールを公開しています。
          </p>
          <div>
            <Link
              href="/profile"
              className="inline-flex items-center text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors underline-offset-4 hover:underline"
            >
              プロフィールを見る →
            </Link>
          </div>
        </section>

        {/* 作ったもの */}
        <section id="works" className="space-y-6 scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-2">
              作ったもの
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
              ここに載せているのは、公開できるものです。
            </p>

            <div className="space-y-10">
              {tiers.map((tier) => (
                <div key={tier.id} className="space-y-4">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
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
                      const linkLabel = isPublished ? "使ってみる →" : "サイトを見る →";

                      return (
                        <article
                          key={work.slug}
                          className="p-5 sm:p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                              {work.name}
                            </h4>
                            <span
                              className={[
                                "text-xs px-2 py-0.5 rounded font-medium",
                                isPublished
                                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border dark:border-emerald-800"
                                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700",
                              ].join(" ")}
                            >
                              {work.status}
                            </span>
                          </div>

                          <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {work.description}
                          </p>

                          {work.url && (
                            <div className="pt-1">
                              <a
                                href={work.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-xs sm:text-sm font-mono text-zinc-900 dark:text-zinc-100 hover:text-zinc-600 dark:hover:text-zinc-300 underline-offset-4 hover:underline transition-colors"
                              >
                                {linkLabel}
                              </a>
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

        {/* このサイトについて */}
        <section id="about" className="space-y-6 scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              このサイトについて
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p>
                Lab_2 は、南澤健一が個人で開発を行うときの屋号です。
              </p>
              <p>
                ここに置いているのは、公開できるものに限っています。ほかに、株式会社COTENのデータベース事業向けの作業支援ツールなども作っています。
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* フッター */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 mt-20">
        <div className="max-w-3xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>© {new Date().getFullYear()} Lab_2. All rights reserved.</div>
          <Link
            href="/profile"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            プロフィール →
          </Link>
        </div>
      </footer>
    </div>
  );
}
