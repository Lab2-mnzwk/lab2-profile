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
                  取り組んできた課題
                </a>
              </li>
              <li>
                <a
                  href="#focus"
                  className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  伴走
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
              南澤健一といいます。山間部の地主業の跡取りをつとめています。現在は青森県弘前市に在住し、岩手県（岩泉・葛巻）の不動産・森林を、関係者の協力を得ながら維持・管理しています。法務事務には約22年間携わりました。
            </p>
            <p>
              また、理念に共感した株式会社COTENのデータベース事業にボランティアとして参加し、作業支援ツールの作成などに取り組ませていただいています。
            </p>
            <p>
              実務や生活の中で感じた課題や関心をきっかけに、生成AIやWeb技術を使ったサービスやツールを作ってみています。
            </p>
          </div>
        </section>

        {/* 取り組んできた課題 */}
        <section id="development" className="scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              取り組んできた課題
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p>
                出発点は、COTENのデータベース事業です。歴史資料をAIで読み取り、目的に沿った形に構造化して出力する作業に関わるなかで、同じやり方が家業の情報整理にも使えるのではと考えました。家業では約2,000haの山林、約230件の不動産、賃貸・林業の契約を管理しており、登記・固定資産・森林簿・契約書と、形式も管理元も違う資料を突き合わせる必要があったためです。そこから管理アプリを作り始めました。家庭での必要から作ったものも含め、扱ってきた課題はおおむね次の型に分かれます。
              </p>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  形の違う資料を読み取って、目的に沿った形にそろえる
                </h3>
                <p>
                  資料をAIで項目ごとに読み取り、使う目的に合わせた形に構造化します。COTENでは歴史資料を、家業では登記や森林関係のPDF・画像を扱ってきました。家業の資料は、表記揺れをプログラムでそろえ、所在などを手掛かりに同じ土地・建物へ紐付けています。整えたデータは Python で Excel にも出力します（Lif、regsort）。
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  → 紙やPDFからの転記、書式の違う書類の集約に。
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  AIに任せるところと、人が確かめるところを分ける
                </h3>
                <p>
                  原文にない推測をさせない出力の設計、プロンプトの調整、モデルの比較、結果の検証を重ねています。法的な判断が要るものはAIに決めさせず、利用者の確認に戻します。AIの出力と原文の違いを文字単位で示す確認画面や、確からしさに応じてExcelのセルを色分けする仕組みも作りました。
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  → AIの出力をそのまま使うのは不安だが、手作業は減らしたい場面に。
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  共有の表を、作業しやすい画面にする
                </h3>
                <p>
                  Googleスプレッドシートやデータベースを裏側に置いたまま、一覧・検索・編集・集計・出力ができる作業画面を作っています。利用者の認証、権限ごとのアクセス制御、行単位でデータを分ける設定（PostgreSQL RLS）も組み込んでいます。
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  → 表の形は変えたくないが、入力が重い・間違えやすい、人によって見せる範囲を変えたい場面に。
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  手元のファイルを外に出さずに処理する
                </h3>
                <p>
                  PDFの結合・分割・書き込みや、共有持分の検算を、ブラウザの中だけで完結させています（PDF Tools、持分の検算）。
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  → 外部のサービスに上げたくない書類の処理に。
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  既製品で合わないところだけ、自分用に作る
                </h3>
                <p>
                  市販の育児アプリから項目を絞り、夫婦の端末で授乳の左右がずれないことと、受診時に見せる印刷に寄せて作りました（育児きろく）。
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  → 市販のアプリが一部だけ合わない場面に。
                </p>
              </div>
              <p>
                主な技術：Next.js / TypeScript / Python（pandas・openpyxl）/ PostgreSQL・Supabase / Google Sheets API / Vercel / Claude API・Gemini API ほか
              </p>
              <p>
                開発は生成AI（ChatGPT、Claude、Gemini、Cursor など）との協働が前提で、ソフトウェアエンジニアとしての職務経験やチーム開発の経験はありません。課題の整理、仕様検討、AIへの指示、動作の検証、実装の採否、公開・運用は自分で担っています。
              </p>
            </div>
          </div>
        </section>

        {/* 個人開発の伴走 */}
        <section id="focus" className="scroll-mt-20">
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              個人開発の伴走（無料）
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p>
                生成AIと一緒に、自分の仕事や暮らしの道具を作ってみたい方の伴走を、無料でしています。実際の困りごとを題材に一緒に作ってみて、その後ご自身でAIと直していけるところまでお付き合いします。話してみて「今回はAIを使わないほうがいい」となることもあります。
              </p>
              <p>
                いまは、どんな相談があり、自分にどこまで担えるかを確かめている段階なので、無料にしています。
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
