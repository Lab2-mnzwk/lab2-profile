export type Work = {
  slug: string;
  name: string; // 表示名
  description: string; // 単体で意味が通る2〜3文の説明（要約を兼ねる）
  status: "公開中" | "デモ公開" | "準備中";
  url?: string; // 公開URL。無い場合はリンクを出さない
};

export const works: Work[] = [
  {
    slug: "pdf-tools",
    name: "PDF Tools",
    description:
      "PDFの表示、結合、分割、書き込み、フォーム入力をブラウザの中だけで行うツールです。選択したファイルはサーバーに送信されず、お使いの端末（PC・スマホ）内で処理が完結します。",
    status: "公開中",
    url: "https://pdf-tools.lab-2.jp",
  },
  {
    slug: "mochibun-calc",
    name: "持分の検算",
    description:
      "相続等を重ねて分母が大きくなった共有持分を、登記の表記のまま入力するか、登記事項証明書の画像をOCRで読み取って、合計が1になるか検算します。小数に直さず分数のまま計算するため、桁が大きくても誤差が出ません。入力内容も証明書の画像も、サーバーには送信・保存されません。",
    status: "公開中",
    url: "https://mochibun-calc.lab-2.jp",
  },
  {
    slug: "lif",
    name: "Lif",
    description:
      "登記、固定資産、森林簿、契約書など形式の異なる資料をAIで項目ごとに構造化し、土地・建物ごとに紐付けて一覧・検索・出力できる不動産・森林資産の管理アプリです。家業の不動産・森林管理の実務から作りました。",
    status: "準備中",
  },
  {
    slug: "regsort",
    name: "regsort（登記情報整理）",
    description:
      "登記事項をAIで読み取り、項目ごとに整理して一覧化するツールです。Lif に先立って作ったもので、同じ機能を Lif にも取り込んでいます。",
    status: "準備中",
  },
];
