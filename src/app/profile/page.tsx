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
  sameAs: ["https://github.com/Lab2-mnzwk", "https://zenn.dev/kmnmzw"],
};

const profileDescription =
  "青森県の南澤健一のプロフィール。岩手県の山林・不動産を管理しながら、生成AIやWeb技術でツールやサイトを作っています。";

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
                    href="#development"
                    className="hover:text-ink transition-colors"
                  >
                    これまでの試み
                  </a>
                </li>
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
              南澤健一といいます。山間部の地主業の跡取りをつとめています。青森県在住で、岩手県の山林・不動産を関係者の協力を得ながら管理しています。法務事務には約22年間携わりました。
            </p>
            <p>
              実務や生活の中で感じた課題や関心から、生成AIやWeb技術を使ったサービス・ツールを制作してみています。
            </p>
          </div>
        </section>

        {/* これまでの試み */}
        <section id="development" className="scroll-mt-20">
          <div data-kiwa="top" className="border-t border-line pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-accent mb-4">
              これまでの試み
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-ink-body">
              <p>
                作ったものは、<Link href="/" className="underline underline-offset-4 hover:text-ink transition-colors">トップページ</Link>の一覧に載せています。取り組みの詳細は、下の「詳細」から。
              </p>
              <p>
                開発には生成AIを使っています。課題の整理や仕様の検討、動作の確認、実装の採否は自分で判断しています。ソフトウェアエンジニアとしての職務経験やチーム開発の経験はありません。
              </p>
              <details>
                <summary
                  data-keep
                  className="cursor-pointer text-sm sm:text-base text-ink-muted hover:text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
                >
                  詳細
                </summary>
                <div className="mt-4 space-y-4">
                  <p className="text-xs sm:text-sm text-ink-subtle">2026年9月時点</p>
                  <ul className="list-disc pl-5 space-y-2 marker:text-ink-faint">
                    <li>
                      <span className="font-semibold text-ink">
                        AIによる資料の構造化：
                      </span>
                      PDF・画像や表データから必要な項目を抽出し、原文と照らし合わせながら確認できる形に整理。
                    </li>
                    <li>
                      <span className="font-semibold text-ink">
                        データの正規化・照合：
                      </span>
                      表記や列構成の違う資料を照合し、同じ対象に関する情報を関連付け。
                    </li>
                    <li>
                      <span className="font-semibold text-ink">
                        Web作業ツール：
                      </span>
                      一覧・検索・入力などの画面を作成。Google Sheetsと連携するツールでは、操作時の待ち時間やAPI呼び出しを減らす工夫も行いました。
                    </li>
                    <li>
                      <span className="font-semibold text-ink">
                        データの設計・保護：
                      </span>
                      データモデルと認証・共有・削除時の扱いを設計文書に整理。権限に応じたアクセス制御、RLS、非公開ストレージ、一時ファイルの削除を実装し、バックアップ・復元手順と監視も整えました。
                    </li>
                    <li>
                      <span className="font-semibold text-ink">
                        AI API導入時の要件整理：
                      </span>
                      外部AIへのデータ送信や送信先での保存・削除について論点を整理し、利用規約・プライバシーポリシーへの記載を含めて専門家に確認中です。
                    </li>
                    <li>
                      <span className="font-semibold text-ink">
                        手元で使うツール：
                      </span>
                      ブラウザ内で完結するPDF加工、共有持分の検算、Webページの文面編集など。Pythonによる資料の加工やExcelへの出力にも取り組みました。
                    </li>
                  </ul>
                  <p>
                    主に使ってきたもの：Next.js / React / TypeScript / Python / PostgreSQL / Supabase / Google Sheets API / Claude API / Gemini API / Vercel
                  </p>
                </div>
              </details>
            </div>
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
                    作ったもの
                  </span>
                  <span className="ml-2 text-xs text-ink-subtle">
                    トップページの一覧
                  </span>
                </div>
                <Link
                  href="/#works"
                  className="text-xs font-mono text-ink-muted hover:text-ink break-all transition-colors"
                >
                  /#works
                </Link>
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
            <p className="text-xs sm:text-sm text-ink-muted mb-4">
              ※政党比較の記述の誤りや項目の提案は、
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSedYnV7atIlKAn1tW2_HYoAFRojmS2l_pBvrv9Z4LKk1lM1BQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-ink transition-colors"
              >
                政党比較の報告フォーム
              </a>
              からお送りください。
            </p>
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
