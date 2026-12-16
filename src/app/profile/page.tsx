import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ThemeMenu from "@/components/ThemeMenu";
import ThemeSwitcher from "@/components/ThemeSwitcher";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "南澤健一",
  url: "https://lab-2.jp/profile",
  address: { "@type": "PostalAddress", addressRegion: "青森県", addressCountry: "JP" },
  sameAs: ["https://github.com/Lab2-mnzwk", "https://zenn.dev/kmnmzw", "https://note.com/lab2_jp"],
};

const profileDescription =
  "Lab_2のプロフィールページ。岩手県の山林・不動産を管理しながら、生成AIやWeb技術でツールやサイトを作っています。";

export const metadata: Metadata = {
  title: "南澤健一のプロフィール",
  description: profileDescription,
  alternates: { canonical: "/profile" },
  openGraph: {
    title: "南澤健一のプロフィール | Lab_2",
    description: profileDescription,
    url: "/profile",
    siteName: "Lab_2",
    type: "website",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary",
    title: "南澤健一のプロフィール | Lab_2",
    description: profileDescription,
  },
};

export default function ProfilePage() {
  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      {/* ページ上部ナビゲーション */}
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
                    href="#links"
                    className="hover:text-ink transition-colors"
                  >
                    リンク
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-ink transition-colors"
                  >
                    お問い合わせ
                  </a>
                </li>
              </ul>
            </nav>
            <ThemeMenu />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 sm:py-16 space-y-16 sm:space-y-20">
        {/* プロフィール */}
        <section id="hero" className="space-y-6 pt-4">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-accent">
            プロフィール
          </h1>
          <div className="space-y-4 text-base sm:text-lg leading-relaxed text-ink-body">
            <p>
              南澤健一といいます。
              <br />
              山間部の地主業の跡取りをつとめています。
              <br />
              青森県在住で、岩手県の山林・不動産を関係者の協力を得ながら管理しています。
              <br />
              法務事務には約22年間携わりました。
              <br />
              2025年7月より
              <a
                href="https://coten.co.jp/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-ink-faint hover:text-ink transition-colors"
              >
                COTEN
              </a>
              の世界史データベースの取り組みに、ボランティア参加させていただいています。
            </p>
            <p>
              実務や生活の中で感じた課題や関心から、生成AIやWeb技術を使ったサービス・ツールを制作してみています。
            </p>
          </div>
        </section>

        {/* リンク */}
        <section id="links" className="scroll-mt-20">
          <div data-kiwa="top" className="border-t border-line pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-accent mb-4">
              リンク
            </h2>
            <div className="space-y-3 text-sm">
              <div data-kiwa="box" className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded border border-line bg-surface/50 gap-2">
                <div>
                  <span className="font-medium text-ink">
                    GitHub
                  </span>
                  <span className="ml-2 text-xs text-ink-subtle">
                    コード・リポジトリ
                  </span>
                </div>
                <a
                  href="https://github.com/Lab2-mnzwk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-ink-muted hover:text-ink break-all transition-colors"
                >
                  https://github.com/Lab2-mnzwk
                </a>
              </div>

              <div data-kiwa="box" className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded border border-line bg-surface/50 gap-2">
                <div>
                  <span className="font-medium text-ink">
                    Zenn
                  </span>
                  <span className="ml-2 text-xs text-ink-subtle">
                    知見・記事
                  </span>
                </div>
                <a
                  href="https://zenn.dev/kmnmzw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-ink-muted hover:text-ink break-all transition-colors"
                >
                  https://zenn.dev/kmnmzw
                </a>
              </div>

              <div data-kiwa="box" className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded border border-line bg-surface/50 gap-2">
                <div>
                  <span className="font-medium text-ink">
                    note
                  </span>
                  <span className="ml-2 text-xs text-ink-subtle">
                    記事・考えごと
                  </span>
                </div>
                <a
                  href="https://note.com/lab2_jp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-ink-muted hover:text-ink break-all transition-colors"
                >
                  https://note.com/lab2_jp
                </a>
              </div>

              <div data-keep data-kiwa="box" className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded border border-line bg-surface/50 gap-2">
                <div>
                  <span className="font-medium text-ink">
                    お問い合わせ
                  </span>
                  <span className="ml-2 text-xs text-ink-subtle">
                    <a
                      href="mailto:contact@lab-2.jp"
                      className="hover:text-ink-body transition-colors"
                    >
                      contact@lab-2.jp
                    </a>
                  </span>
                </div>
                <a
                  href="mailto:contact@lab-2.jp"
                  className="text-xs font-mono text-ink-muted hover:text-ink break-all transition-colors"
                >
                  mailto:contact@lab-2.jp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* お問い合わせ */}
        <section id="contact" className="scroll-mt-20">
          <div data-kiwa="top" className="border-t border-line pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-accent mb-4">
              お問い合わせ
            </h2>
            <ContactForm />
          </div>
        </section>
      </main>

      {/* フッター */}
      <footer data-kiwa="top" className="border-t border-line py-8 mt-16 sm:mt-20">
        <div className="max-w-3xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-subtle">
          <div>© {new Date().getFullYear()} Lab_2. All rights reserved.</div>
          <ThemeSwitcher />
          <a
            href="#hero"
            className="hover:text-ink transition-colors"
          >
            ページ上部へ戻る ↑
          </a>
        </div>
        <p className="max-w-3xl mx-auto px-6 mt-4 text-xs sm:text-sm text-ink-muted">
          アクセス状況を把握するため、個人を特定しない形でアクセス解析を利用しています。
        </p>
      </footer>
    </div>
  );
}
