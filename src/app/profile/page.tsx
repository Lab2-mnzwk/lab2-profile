import React from "react";
import Image from "next/image";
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
  image: "https://lab-2.jp/profile.jpg",
  address: { "@type": "PostalAddress", addressLocality: "弘前市", addressRegion: "青森県", addressCountry: "JP" },
  sameAs: ["https://github.com/Lab2-mnzwk", "https://zenn.dev/kmnmzw"],
};

export const metadata: Metadata = {
  title: "南澤健一のプロフィール（弘前市）",
  description:
    "青森県弘前市の南澤健一のプロフィール。歴史資料の構造化に携わったことをきっかけに、家業の不動産・森林の情報整理などに生成AIとWeb技術を応用しています。AIを使ったツールづくりを、無料で一緒に試す取り組みも行っています。",
  alternates: { canonical: "/profile" },
  openGraph: {
    title: "南澤健一のプロフィール（弘前市） | Lab_2",
    description:
      "青森県弘前市の南澤健一のプロフィール。歴史資料の構造化に携わったことをきっかけに、家業の不動産・森林の情報整理などに生成AIとWeb技術を応用しています。AIを使ったツールづくりを、無料で一緒に試す取り組みも行っています。",
    url: "/profile",
    siteName: "Lab_2",
    type: "website",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary",
    title: "南澤健一のプロフィール（弘前市） | Lab_2",
    description:
      "青森県弘前市の南澤健一のプロフィール。歴史資料の構造化に携わったことをきっかけに、家業の不動産・森林の情報整理などに生成AIとWeb技術を応用しています。AIを使ったツールづくりを、無料で一緒に試す取り組みも行っています。",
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
                    href="#focus"
                    className="hover:text-ink transition-colors"
                  >
                    一緒に試す
                  </a>
                </li>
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
          <div className="space-y-4 text-base sm:text-lg leading-relaxed text-ink-body flow-root">
            <p>
              <Image src="/profile.jpg" alt="南澤健一" width={96} height={96} priority className="float-right ml-4 mb-2 h-20 w-20 sm:h-24 sm:w-24 rounded-full object-cover border border-line" />南澤健一といいます。山間部の地主業の跡取りをつとめています。現在は青森県弘前市に在住し、岩手県（岩泉・葛巻）の山林・不動産を関係者の協力を得ながら管理しています。法務事務には約22年間携わりました。
            </p>
            <p>
              また、株式会社COTENのデータベース事業にボランティア参加させていただいています。
            </p>
            <p>
              今は、実務や生活の中で感じた課題や関心から、生成AIやWeb技術を使ったサービス・ツールを作ってみています。
            </p>
          </div>
        </section>

        {/* 個人開発の伴走 */}
        <section id="focus" className="scroll-mt-20">
          <div data-kiwa="top" className="border-t border-line pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-accent mb-4">
              AIと何かつくってみる、一緒にいかがですか（無料）
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-ink-body">
              <p>
                身近な課題や関心事について、生成AIと何かをつくってみる。その面白みを共有できたらと思っています。私自身も実際の取り組みに触れ、人とのつながりや学びを得る機会にしたいと考えています。
              </p>
              <p>
                仕事としてではないため、費用はいただきません。納期や継続的な保守のお約束はできませんが、作ったあとにご自身で手を入れて使い続けられる状態を目指します。つくりたいものが具体的でなくても、途中でやめても構いません。
              </p>
              <p>
                弘前市内とその近辺でしたら直接伺います。それ以外の地域の方とは、オンラインで対応できればと考えています。
              </p>
              <p data-keep>
                気軽にご連絡ください。{" "}
                <a
                  href="mailto:contact@lab-2.jp"
                  className="font-mono underline underline-offset-4 hover:text-ink transition-colors"
                >
                  contact@lab-2.jp
                </a>
              </p>
              <p data-keep>
                メールのほか、ページ下部の
                <a
                  href="#contact"
                  className="underline underline-offset-4 hover:text-ink transition-colors"
                >
                  お問い合わせフォーム
                </a>
                からも送れます。
              </p>
              <p data-keep className="text-xs sm:text-sm text-ink-muted">
                ※登記や申請書類の作成、個別の法律相談はお受けできません。
              </p>
            </div>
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
                作ったものは、<Link href="/" className="underline underline-offset-4 hover:text-ink transition-colors">トップページ</Link>の一覧に載せています。取り組みの詳細は、下の「技術の詳細」から開けます。
              </p>
              <p>
                開発は生成AIとの協働が前提です。課題の整理、仕様検討、動作検証、実装の採否、公開・運用を自分で担っています。ソフトウェアエンジニアとしての職務・チーム開発の経験はありません。
              </p>
              <details>
                <summary
                  data-keep
                  className="cursor-pointer text-sm sm:text-base text-ink-muted hover:text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
                >
                  技術の詳細
                </summary>
                <div className="mt-4 space-y-4">
                  <p className="text-xs sm:text-sm text-ink-subtle">2026年9月時点</p>
                  <ul className="list-disc pl-5 space-y-2 marker:text-ink-faint">
                    <li>
                      <span className="font-semibold text-ink">
                        AIによる資料の構造化：
                      </span>
                      PDF・画像と表データから必要な項目を抽出。原文にない推測を避ける出力設計、対象ページの切り出し、モデルの切り替え、根拠・確度の出力、原文との文字単位の差分表示。
                    </li>
                    <li>
                      <span className="font-semibold text-ink">
                        データの正規化・照合：
                      </span>
                      表記揺れや列構成の違いを吸収し、複数の資料にある情報を照合・関連付け。
                    </li>
                    <li>
                      <span className="font-semibold text-ink">
                        Web作業ツール：
                      </span>
                      一覧・検索・入力・レビュー画面を作成。Google Sheets APIとの連携では、先読みやキャッシュ、背景保存を用いて操作時の待ち時間とAPI呼び出しを抑制。
                    </li>
                    <li>
                      <span className="font-semibold text-ink">
                        認証・データ保護：
                      </span>
                      OAuth認証、権限別のアクセス制御、PostgreSQL RLS、非公開ストレージ、一時ファイルの削除処理を実装。
                    </li>
                    <li>
                      <span className="font-semibold text-ink">
                        AI API導入時の要件整理：
                      </span>
                      外部AIへのデータ送信、送信先での保存・削除、利用規約・プライバシーポリシーの記載など、法務・個人情報に関わる論点を整理し、専門家への確認を進めています。
                    </li>
                    <li>
                      <span className="font-semibold text-ink">
                        PDF・Excel処理：
                      </span>
                      PythonによるPDFの切り出し、データ整形、Excelへの書式付き出力を実装。ブラウザ内で完結するPDF編集や、BigIntを用いた分数の計算。
                    </li>
                    <li>
                      <span className="font-semibold text-ink">
                        開発支援ツール：
                      </span>
                      画面上のテキストからソースコードの位置を特定する編集ツールや、選択したテキストを扱うブラウザ拡張。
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
                    ツールとアプリ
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
