import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プロフィール",
  description:
    "COTENのデータベース事業で資料の構造化に関わったことをきっかけに、家業の不動産・森林の情報整理などに生成AIとWeb技術を応用しています。個人開発の伴走も無料で行っています。",
  openGraph: {
    title: "プロフィール | Lab_2",
    description:
      "COTENのデータベース事業で資料の構造化に関わったことをきっかけに、家業の不動産・森林の情報整理などに生成AIとWeb技術を応用しています。個人開発の伴走も無料で行っています。",
    type: "website",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary",
    title: "プロフィール | Lab_2",
    description:
      "COTENのデータベース事業で資料の構造化に関わったことをきっかけに、家業の不動産・森林の情報整理などに生成AIとWeb技術を応用しています。個人開発の伴走も無料で行っています。",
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
                  取り組んできた機能・技術
                </a>
              </li>
              <li>
                <a
                  href="#focus"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  一緒に試す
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
        {/* プロフィール */}
        <section id="hero" className="space-y-6 pt-4">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            プロフィール
          </h1>
          <div className="space-y-4 text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            <p>
              南澤健一といいます。山間部の地主業の跡取りをつとめています。現在は青森県弘前市に在住し、岩手県（岩泉・葛巻）の山林約2,000ha・不動産約230件を、関係者の協力を得ながら維持・管理しています。法務事務には約22年間携わりました。
            </p>
            <p>
              また、理念に共感した株式会社COTENのデータベース事業にボランティアとして参加し、作業支援ツールの作成などに取り組ませていただいています。
            </p>
            <p>
              今は、実務や生活の中で感じた課題や関心から、生成AIやWeb技術を使ったサービス・ツールを作ってみています。
            </p>
          </div>
        </section>

        {/* 取り組んできた機能・技術 */}
        <section id="development" className="scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              取り組んできた機能・技術
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <ul className="list-disc pl-5 space-y-2 marker:text-zinc-400 dark:marker:text-zinc-600">
                <li>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    AIによる資料の構造化：
                  </span>
                  PDF・画像と表データから必要な項目を抽出。原文にない推測を避ける出力設計、対象ページの切り出し、モデルの切り替え、根拠・確度の出力、原文との文字単位の差分表示を実装。
                </li>
                <li>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    データの正規化・照合：
                  </span>
                  表記揺れや列構成の違いを吸収し、複数の資料にある情報を照合・関連付け。
                </li>
                <li>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    Web作業ツール：
                  </span>
                  一覧・検索・入力・レビュー画面を作成。Google Sheets APIとの連携では、先読みやキャッシュ、背景保存を用いて操作時の待ち時間とAPI呼び出しを抑制。
                </li>
                <li>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    認証・データ保護：
                  </span>
                  OAuth認証、権限別のアクセス制御、PostgreSQL RLS、非公開ストレージ、一時ファイルの削除処理を実装。
                </li>
                <li>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    AI API導入時の要件整理：
                  </span>
                  外部AIへのデータ送信、送信先での保存・削除、利用規約・プライバシーポリシーの記載など、法務・個人情報に関わる論点を整理し、専門家への確認を進めています。
                </li>
                <li>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    PDF・Excel処理：
                  </span>
                  PythonによるPDFの切り出し、データ整形、Excelへの書式付き出力を実装。ブラウザ内で完結するPDF編集や、BigIntを用いた分数の厳密計算にも取り組んでいます。
                </li>
                <li>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    開発支援ツール：
                  </span>
                  画面上のテキストからソースコードの位置を特定する編集ツールや、選択したテキストを扱うブラウザ拡張を開発。
                </li>
              </ul>
              <p>
                主な技術：Next.js / React / TypeScript / Python / PostgreSQL / Supabase / Google Sheets API / Claude API / Gemini API / Vercel
              </p>
              <p>
                開発は生成AIとの協働が前提です。課題の整理、仕様検討、動作検証、実装の採否、公開・運用を自分で担っています。ソフトウェアエンジニアとしての職務経験やチーム開発の経験はありません。
              </p>
            </div>
          </div>
        </section>

        {/* 個人開発の伴走 */}
        <section id="focus" className="scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              AIを用いた仕事や暮らしのツールづくりを、一緒に試しませんか（無料）
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p>
                表への入力、資料の整理、繰り返しの確認作業など。「少し楽にできないかな」と思っていることを聞き、ツールにできるか一緒に考えます。また、AIを活用して一緒に作り、ご自身での修正・保守の仕方も確認します。途中でやめたり、AIを使わない方がよいという結論でもかまいません。
              </p>
              <p>
                いまは、どんな相談があり、私がどのように担えるかを確かめている段階です。相談する方にとっても、AIを実際に試して役に立つのか、判断をする機会になればと考え、無料で試行しています。
              </p>
              <p>
                弘前市内でしたら伺います。それ以外の地域はオンラインで。気軽にご連絡ください。{" "}
                <a
                  href="mailto:contact@lab-2.jp"
                  className="font-mono underline underline-offset-4 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  contact@lab-2.jp
                </a>
              </p>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                ※登記や申請書類の作成、個別の法律相談はお受けできません。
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
                    ツールとアプリ
                  </span>
                  <span className="ml-2 text-xs text-zinc-500">
                    トップページの一覧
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
