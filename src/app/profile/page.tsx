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
                  href="#about"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  経歴
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  扱ってきたこと
                </a>
              </li>
              <li>
                <a
                  href="#background"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  背景・動機
                </a>
              </li>
              <li>
                <a
                  href="#focus"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  現在の試み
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

      <main className="max-w-3xl mx-auto px-6 py-12 sm:py-16 space-y-20">
        {/* Hero */}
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
              自己紹介・活動紹介
            </h1>
          </div>
          <p className="text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            約22年にわたり法務事務に携わった後、現在は青森県弘前市を拠点に、岩手県（岩泉・葛巻）にある家業の不動産・森林管理に携わっています。
            実務上の課題と新しい技術への関心から、生成AI・Web・データ処理を使った個人開発を続けており、COTENデータベース事業のボランティア活動にも参加しています。
          </p>
        </section>

        {/* About: 経歴・背景 */}
        <section id="about" className="space-y-6 scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              経歴・現在地
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p>
                約22年にわたり法務事務に携わり、文書・資料管理、庶務・会計などの実務を経験しました。
                法令や各種資料を読み込み、事実関係、手続、関係者の主張を客観的・構造的に整理する業務に長く携わってきました。
              </p>
              <p>
                現在は弘前市を拠点に、岩手県（岩泉・葛巻）にある家業の不動産・森林管理に携わっています。
              </p>
              <p>
                また、COTENデータベース事業のボランティア活動に参加し、歴史資料の解釈・構造化・正規化、PDFからLLM・Pythonを経由したExcel処理、Googleスプレッドシートを扱う作業支援Webツールの開発、AI出力の検証方法やプロンプト改善に関わっています。
              </p>
            </div>
          </div>
        </section>

        {/* What I work on: 扱ってきたこと */}
        <section id="work" className="space-y-8 scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-2">
              扱ってきたこと・実装してきた機能
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
              実務課題の解決やデータ処理のために、主に以下の処理・ツールを実装・検証してきました。
            </p>

            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  1. PDF・画像資料のAI解析・構造化
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  登記、固定資産、森林関係資料等の文書をAIへ送り、項目単位の構造化データに変換。
                  原文にない推測を避ける出力設計、プロンプトの調整、モデル比較および出力結果の検証を行っています。
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  2. 形式の異なる資料の正規化・照合・統合
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  表記揺れやフォーマットの異なるデータを正規化し、所在情報などを手掛かりに同一の土地・建物や関連データへ紐付ける処理を構築しています。
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  3. Web業務ツールの作成
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  一覧表示、検索、編集、集計、登録、ファイル出力など、実務で必要な操作を行うWebインターフェース。
                  Googleスプレッドシートやデータベースをバックエンドにした作業画面を構築しています。
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  4. 認証・権限管理・データ保護
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  利用者認証、権限別アクセス制御、非公開ストレージの管理、PostgreSQL RLS（行レベルセキュリティ）などを組み込んだ構成を実装しています。
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  5. Pythonによるデータ処理・Excel連携
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  PDFやAI出力をPythonで整形し、pandas や openpyxl 等を用いたExcel出力や大量の表データ処理を行っています。
                </p>
              </div>
            </div>

            {/* 利用技術スタック */}
            <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-900 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                主な利用技術・環境
              </h3>
              <p className="text-xs sm:text-sm font-mono text-zinc-700 dark:text-zinc-300 leading-relaxed break-words">
                Next.js / React / TypeScript / Python / Streamlit / pandas / openpyxl /
                PostgreSQL / Supabase / Google Sheets API / Redis / Upstash / Vercel /
                Gemini API / Claude API / Git / GitHub
              </p>
            </div>

            {/* 開発実態についての注記 */}
            <div className="mt-6 p-4 rounded-md bg-zinc-100/70 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 space-y-2 leading-relaxed">
              <div className="font-semibold text-zinc-800 dark:text-zinc-200">
                開発スタイルについて
              </div>
              <p>
                現在の実装は生成AI（ChatGPT, Claude, Gemini, Cursor等）との協働を前提としています。課題の整理、仕様検討、AIへの指示、型チェック・ビルド・動作検証、実装の採否判断、公開・運用は自身で一貫して担当しています。ソフトウェアエンジニアとしての職務経験・チーム開発の経験はありません。
              </p>
            </div>
          </div>
        </section>

        {/* Background / Why: なぜ作り始めたか */}
        <section id="background" className="space-y-6 scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              背景・開発の出発点
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p>
                岩手県（岩泉・葛巻）における家業の資産・契約管理が、個人開発の直接の出発点です。
              </p>
              <div className="p-4 rounded-md bg-zinc-100/50 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-800/60">
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  管理対象の実務規模
                </div>
                <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm font-mono text-zinc-800 dark:text-zinc-200">
                  <li>山林: 約2,000ha</li>
                  <li>不動産: 約230筆</li>
                  <li>賃貸契約: 約20件</li>
                  <li>林業契約: 約15件</li>
                </ul>
              </div>
              <p>
                登記、固定資産、森林簿、各種契約書など、形式も管理主体も異なる資料が分散しており、これらを照合・整理しないと全体像を把握しにくいという実務上の課題がありました。
                この課題を解決するため、紙やPDFのデータ化、フォーマットの統一、照合処理を自ら作り始めたことが活動の原点です。
              </p>
            </div>
          </div>
        </section>

        {/* Current focus: 今何を試しているか */}
        <section id="focus" className="space-y-6 scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              今何を試しているか
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p>
                最近は、自分がAIと一緒に開発してきた経験を、他の人の実際の業務課題にも生かせないか試しています。
              </p>
              <p>
                ただし、AIを使うこと自体を目的にはしていません。実際の課題や実現したいことを題材に一緒に試し、その人や事業にとってAIが本当に役に立つのか、取り入れるかどうかを判断するための材料を増やすことを重視しています。試した結果が「AIで小さな道具を作る」でも、「既存のExcelを少し直す」でも、「今回はAIを使わない」でも構いません。
              </p>
              <p>
                進め方は次のとおりです。
              </p>
              <div className="p-4 rounded-md bg-zinc-100/70 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80">
                <ol className="space-y-2 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-zinc-500">1.</span>
                    <span>実務課題の整理</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-zinc-500">2.</span>
                    <span>AIと一緒に小さな道具（ツール）を試作</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-zinc-500">3.</span>
                    <span>実際の業務で使ってみる</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-zinc-500">4.</span>
                    <span>使った結果をもとに修正する、または見送りを判断する</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-zinc-500">5.</span>
                    <span>続ける場合は、本人がAIと協働して改修を続けられる状態へ</span>
                  </li>
                </ol>
              </div>
              <p>
                まずは少人数で、需要と自分に担える範囲を確かめている段階です。
              </p>
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  想定される対象例
                </h3>
                <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  <li>Excel・PDFを使った手作業の効率化</li>
                  <li>情報の整理、検索、分類、集計処理</li>
                  <li>PDF・画像資料からのAI抽出・構造化</li>
                  <li>ExcelデータとPDF資料の照合・AI補完</li>
                  <li>大量の表データを扱う小規模Webツールの作成</li>
                  <li>Pythonによるデータ整形・自動化処理</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Links: リンク */}
        <section id="links" className="space-y-6 scroll-mt-20">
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
                <div className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                  [GitHub URL — TODO]
                </div>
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
                <div className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                  [Zenn URL — TODO]
                </div>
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
                <div>
                  <Link
                    href="/#works"
                    className="text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  >
                    Lab_2 トップへ →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact: お問い合わせ */}
        <section id="contact" className="space-y-6 scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              お問い合わせ
            </h2>
            <div className="p-4 rounded-md border border-dashed border-zinc-300 dark:border-zinc-700 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              <p className="font-mono text-zinc-500 dark:text-zinc-400 mb-1">
                [Contact / 連絡先 — TODO]
              </p>
              <p>
                公開用の連絡先（メールアドレスまたはフォーム）は確定後に掲載予定です。
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* フッター */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 mt-20">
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
