import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プロフィール",
  description:
    "約22年の法務事務の経験と家業（不動産・森林管理）の実務課題を背景に、生成AI・Web・データ処理を活用した個人開発やツールの試作を行っています。",
  openGraph: {
    title: "プロフィール | Lab_2",
    description:
      "約22年の法務事務の経験と家業の実務課題を背景に、生成AI・Web・データ処理を活用した個人開発やツールの試作を行っています。",
    type: "website",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary",
    title: "プロフィール | Lab_2",
    description:
      "約22年の法務事務の経験と家業の実務課題を背景に、生成AI・Web・データ処理を活用した個人開発やツールの試作を行っています。",
  },
};

export default function ProfilePage() {
  return (
    <div className="min-h-screen">
      {/* ページ上部ナビゲーション */}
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
                  href="#development"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  開発について
                </a>
              </li>
              <li>
                <a
                  href="#focus"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  今試していること
                </a>
              </li>
              <li>
                <a
                  href="#links"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  リンク
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 sm:py-16 space-y-16 sm:space-y-20">
        {/* 自己紹介 */}
        <section id="hero" className="space-y-6 pt-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono px-2.5 py-1 rounded bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              <span>Public Profile</span>
              <span className="text-zinc-400 dark:text-zinc-600">|</span>
              <span>Lab_2</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              <span className="text-zinc-400 dark:text-zinc-500 text-lg sm:text-xl font-normal block mb-1">
                南澤 健一
              </span>
              自己紹介
            </h1>
          </div>
          <div className="space-y-4 text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            <p>
              山間部の地主業の跡取りをつとめています。現在は青森県弘前市に在住し、岩手県（岩泉・葛巻）の不動産・森林を、関係者の協力を得ながら維持・管理しています。法務事務には約22年間携わりました。
            </p>
            <p>
              また、理念に共感した株式会社COTENのデータベース事業にボランティアとして参加し、作業支援ツールの作成などに取り組ませていただいています。
            </p>
            <p>
              実務や生活の中で感じた課題をきっかけに、生成AIやWeb技術を使ったサービスやツールを作ってみています。
            </p>
          </div>
        </section>

        {/* 開発について */}
        <section id="development" className="scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              開発について
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p>
                家業では、約2,000haの山林、約230件の不動産、賃貸・林業に関する各種契約を管理しています。登記、固定資産、森林簿、契約書など、形式や管理主体の異なる資料を照合・整理する必要から、PDFのデータ化やデータの正規化・照合、管理用Webサービスの開発を始めました。
              </p>
              <p>
                これまで、PDF・画像資料のAI解析と構造化、形式の異なるデータの統合、データベースやGoogleスプレッドシートと連携したWebツールなどを作成しています。
              </p>
              <p>
                主に使用している技術は、Next.js、TypeScript、Python、Supabase、PostgreSQL、Gemini API、Claude APIなどです。
              </p>
              <p>
                開発は生成AIとの協働を前提とし、課題の整理、仕様検討、実装の採否判断、動作検証、公開・運用を自身で行っています。ソフトウェアエンジニアとしての職務経験や、チーム開発の経験はありません。
              </p>
            </div>
          </div>
        </section>

        {/* 今試していること */}
        <section id="focus" className="scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              今試していること
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p>
                最近は、自分がAIと一緒に開発してきた経験を、他の人の実際の業務課題にも生かせないか試しています。
              </p>
              <p>
                AIを使うこと自体を目的とせず、既存のExcelを直す、簡単なツールを試作する、今回はAIを使わないと判断することも含め、実際に役立つ形を一緒に探るものです。まずは少人数で、需要と自分に担える範囲を確かめています。
              </p>
            </div>
          </div>
        </section>

        {/* リンク */}
        <section id="links" className="scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              リンク
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 gap-2">
                <div>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    GitHub
                  </span>
                  <span className="ml-2 text-xs text-zinc-500">
                    コード・リポジトリ
                  </span>
                </div>
                <a
                  href="https://github.com/Lab2-mnzwk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 break-all transition-colors"
                >
                  https://github.com/Lab2-mnzwk
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 gap-2">
                <div>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    Zenn
                  </span>
                  <span className="ml-2 text-xs text-zinc-500">
                    知見・記事
                  </span>
                </div>
                <a
                  href="https://zenn.dev/kmnmzw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 break-all transition-colors"
                >
                  https://zenn.dev/kmnmzw
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 gap-2">
                <div>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    作ったもの
                  </span>
                  <span className="ml-2 text-xs text-zinc-500">
                    公開しているツールの一覧
                  </span>
                </div>
                <Link
                  href="/#works"
                  className="text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 break-all transition-colors"
                >
                  /#works
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 gap-2">
                <div>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    お問い合わせ
                  </span>
                  <span className="ml-2 text-xs text-zinc-500">
                    <a
                      href="mailto:contact@lab-2.jp"
                      className="hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
                    >
                      contact@lab-2.jp
                    </a>
                  </span>
                </div>
                <a
                  href="mailto:contact@lab-2.jp"
                  className="text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 break-all transition-colors"
                >
                  mailto:contact@lab-2.jp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* フッター */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 mt-16 sm:mt-20">
        <div className="max-w-3xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>© {new Date().getFullYear()} Lab_2. All rights reserved.</div>
          <a
            href="#hero"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            ページ上部へ戻る ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
