export type WorkTier = "tools" | "apps";

export type Work = {
  slug: string;
  name: string; // 表示名
  tier: WorkTier; // tools: ブラウザ完結の単機能ツール / apps: 認証・DBを伴うアプリ
  description: string; // 単体で意味が通る2〜3文の説明（要約を兼ねる）
  status: "公開中" | "デモ公開" | "デモ公開・一般提供準備中" | "法務確認中" | "自宅で運用中" | "準備中" | "試作公開";
  url?: string; // 公開URL。無い場合はリンクを出さない
  demoPassword?: string; // デモ版の合言葉。ある場合のみカードに表示
  demoNote?: string; // デモ版についての補足。ある場合のみカードに表示
};

export const tiers: { id: WorkTier; label: string; caption: string }[] = [
  {
    id: "tools",
    label: "Tools",
    caption: "ブラウザ内で処理が完結する単機能のツール。登録不要で使えます。",
  },
  {
    id: "apps",
    label: "Apps",
    caption: "アカウント登録やデータベースを伴うアプリ。",
  },
];

export const works: Work[] = [
  {
    slug: "pdf-tools",
    name: "PDF Tools",
    tier: "tools",
    description:
      "PDFの表示、結合、分割、書き込み、フォーム入力をブラウザの中だけで行うツールです。選択したファイルはサーバーに送信されず、お使いの端末（PC・スマホ）内で処理が完結します。",
    status: "公開中",
    url: "https://pdf-tools.lab-2.jp",
  },
  {
    slug: "mochibun-calc",
    name: "持分の検算",
    tier: "tools",
    description:
      "相続等を重ねて分母が大きくなった共有持分を、登記の表記のまま入力するか、登記事項証明書の画像をOCRで読み取り、合計が1になるか検算します。小数に直さず分数のまま計算するため、桁が大きくても誤差が出ません。入力内容や解析対象登記情報は、サーバーには送信・保存されません。",
    status: "公開中",
    url: "https://mochibun-calc.lab-2.jp",
  },
  {
    slug: "page-text-editor",
    name: "Next.js Page Text Editor",
    tier: "tools",
    description:
      "ローカルで動かしている Next.js サイトをプレビューしながら、画面上のテキストや title・description などの Metadata をクリックして編集し、そのままソースファイルに反映・保存するツールです。AI で作ったサイトの文言を、実際の見え方を確認しながら自分の言葉に調整する用途を想定しています。ファイルの読み書きはブラウザ（デスクトップ版 Chrome / Edge）の File System Access API で行い、サーバーへのアップロードはしません。",
    status: "公開中",
    url: "https://page-text-editor.lab-2.jp",
  },
  {
    slug: "facets",
    name: "facets",
    tier: "tools",
    description:
      "一つの出来事を、資料から出来事・状況・立場・主観に整理し、二つの見方で表示するツールです。parallax では見る期間や範囲、目線を切り替えたときの捉え方の違いを、umwelten では立場ごとに何を認識し、どのような主観が形づくられたかを表示します。歴史事実の確認を目的とするものではありません。",
    status: "試作公開",
    url: "https://facets.lab-2.jp",
  },
  {
    slug: "lif",
    name: "Lif",
    tier: "apps",
    description:
      "登記、固定資産、森林簿、契約書など形式の異なる資料をAIで項目ごとに構造化し、土地・建物ごとに紐付けて一覧・検索・出力できる不動産・森林資産の管理アプリです。家業の不動産・森林管理の実務から作りました。現在、AI API の利用に伴う法務面の確認を進めており、一般提供に向けて準備中です。",
    status: "デモ公開・一般提供準備中",
    url: "https://lif.lab-2.jp",
  },
  {
    slug: "regsort",
    name: "regsort（登記情報整理）",
    tier: "apps",
    description:
      "登記事項をAIで読み取り、項目ごとに整理して一覧化・出力するツールです。Lif に先立って作ったもので、同じ機能を Lif にも取り込んでいます。AI API の利用に伴う法務面の確認を、Lif とあわせて進めています。",
    status: "デモ公開・一般提供準備中",
    url: "https://regsort.lab-2.jp",
  },
  {
    slug: "babylog",
    name: "育児きろく",
    tier: "apps",
    description:
      "授乳・おむつ・沐浴・生活リズム等を記録・共有し、受診時に伝えやすい形式で出力するアプリです。アプリ名・アイコンの変更もできます。現在は夫婦間で使っています。",
    status: "デモ公開",
    url: "https://babylog-demo.lab-2.jp",
    demoPassword: "demo",
    demoNote:
      "デモの記録は共有となっており、毎日0時（日本時間）にサンプルデータにリセットされます。",
  },
];
