export type Work = {
  slug: string;
  name: string; // 表示名
  summary: string; // 1行の要約
  description: string; // 2〜3文の説明
  status: "公開中" | "デモ公開" | "準備中";
  url?: string; // 公開URL。無い場合はリンクを出さない
};

export const works: Work[] = [
  {
    slug: "pdf-tools",
    name: "PDF Tools",
    summary:
      "ブラウザの中だけで動くPDFの表示・結合・分割・書き込み・フォーム入力",
    description:
      "PDFの表示、結合、分割、書き込み、フォーム入力をブラウザ内で行うツールです。ファイルはサーバーに送信されず、アクセス端末内のみで処理されます。",
    status: "公開中",
    url: "https://pdf-tools.lab-2.jp",
  },
  {
    slug: "mochibun-calc",
    name: "持分の検算",
    summary:
      "不動産の共有持分の合計が1になるかを、分数のまま誤差なく検算",
    description:
      "相続等を重ねて分母が大きくなった共有持分を、登記の表記のまま入力して合計を検算します。小数に直さず分数のまま計算するため、桁が大きくても誤差が出ません。入力内容はサーバーに送信・保存されません。",
    status: "公開中",
    url: "https://mochibun-calc.lab-2.jp",
  },
  {
    slug: "lif",
    name: "Lif",
    summary:
      "不動産・森林資産の管理アプリ。登記・固定資産・森林簿・契約をAIで構造化を用いて関連付け。",
    description:
      "登記、固定資産、森林簿、契約書など形式の異なる資料をAIで項目ごとに構造化し、土地・建物ごとに紐付けて一覧・検索・出力できる管理アプリです。家業の不動産・森林管理の実務から作りました。",
    status: "準備中",
  },
  {
    slug: "regsort",
    name: "regsort（登記情報整理）",
    summary: "登記情報をAIで項目ごとに整理して一覧にするツール",
    description:
      "登記事項をAIで読み取り、項目ごとに整理して一覧化するツールです。Lif に先立って作ったもので、同じ機能を Lif にも取り込んでいます。",
    status: "準備中",
  },
];
