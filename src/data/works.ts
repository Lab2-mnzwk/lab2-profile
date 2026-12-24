export type WorkTier = "sites" | "apps" | "tools";
export type SiteGroup = "experiments" | "public-data";

export type Work = {
  slug: string;
  name: string; // 表示名
  tier: WorkTier; // sites: 試作コンテンツや情報を整理したサイト / apps: 認証・DBを伴うアプリ / tools: ブラウザ完結の単機能ツール
  group?: SiteGroup; // sites内の小区分（表示順は tiers[].groups に従う）
  description: string; // 単体で意味が通る2〜3文の説明（要約を兼ねる）
  status: "公開中" | "デモ公開" | "デモ公開・一般提供準備中" | "法務確認中" | "自宅で運用中" | "準備中" | "試作公開";
  url?: string; // 公開URL。無い場合はリンクを出さない
  links?: { label: string; url: string }[]; // カードの説明文の下に並べるリンク。ある場合のみ表示
  demoPassword?: string; // デモ版の合言葉。ある場合のみカードに表示
  demoNote?: string; // デモ版についての補足。ある場合のみカードに表示
};

export type TierDef = {
  id: WorkTier;
  label: string;
  caption: string;
  groups?: { id: SiteGroup; label: string }[];
};

export const tiers: TierDef[] = [
  {
    id: "sites",
    label: "Sites",
    caption: "試作コンテンツや、公表資料・地域情報を整理したサイト。",
    groups: [
      { id: "experiments", label: "試作" },
      { id: "public-data", label: "公共データ・地域情報" },
    ],
  },
  {
    id: "apps",
    label: "Apps",
    caption: "情報を記録・管理するアプリ。",
  },
  {
    id: "tools",
    label: "Tools",
    caption: "ブラウザ内で処理が完結する単機能のツール。登録不要で使えます。",
  },
];

export const works: Work[] = [
  {
    slug: "facets",
    name: "facets",
    tier: "sites",
    group: "experiments",
    description:
      "一つの出来事を、出来事・状況・立場・主観などに分け、複数の見方でたどるサイトです。歴史事実の確認を目的とするものではありません。",
    status: "公開中",
    url: "https://facets.lab-2.jp",
    links: [
      { label: "note「記録とAI、世界の捉え方」", url: "https://note.com/lab2_jp/m/ma8d2d2d372b9" },
    ],
  },
  {
    slug: "awai",
    name: "あわひ",
    tier: "sites",
    group: "experiments",
    description:
      "水辺や雪山など八つの景色に触れて、音や波紋を出して遊ぶサイトです。景色やリズムを作って残すこともできます。演奏の記録はブラウザ内にだけ残ります。",
    status: "公開中",
    url: "https://awai.lab-2.jp",
  },
  {
    slug: "aomori-event-map",
    name: "青森県イベントマップ",
    tier: "sites",
    group: "public-data",
    description:
      "青森県内40市町村のイベントを、地図と日付で探せる非公式サイトです。基準の市町村を選ぶと、周辺市町村の分もあわせて表示します。自治体や施設などの公開情報と、主催者からの投稿をもとに掲載しています。",
    status: "公開中",
    url: "https://aomori-event-map.lab-2.jp",
    links: [
      { label: "使い方・掲載ガイド", url: "https://aomori-event-map.lab-2.jp/guide" },
    ],
  },
  {
    slug: "party-compare",
    name: "政党比較",
    tier: "sites",
    group: "public-data",
    description:
      "国政政党の理念・政策、組織、政治とお金を共通の項目で整理し、資料へのリンクを付けたサイトです。優劣の評価や、立場による色分けはしません。",
    status: "公開中",
    url: "https://party-compare.lab-2.jp",
  },
  {
    slug: "aomori-municipality-compare",
    name: "青森県 自治体比較",
    tier: "sites",
    group: "public-data",
    description:
      "青森県の全40市町村を、人口・財政・子育て支援など47項目の公表データで比較できるサイトです。すべての値に一次資料へのリンクを付けています。順位付けはしません。",
    status: "公開中",
    url: "https://aomori-municipality-compare.lab-2.jp",
    links: [
      { label: "比較表をひらく", url: "https://aomori-municipality-compare.lab-2.jp/compare" },
      { label: "掲載基準・出典一覧", url: "https://aomori-municipality-compare.lab-2.jp/about" },
    ],
  },
  {
    slug: "hirosaki-gikai-index",
    name: "ひろさき議会索引",
    tier: "sites",
    group: "public-data",
    description:
      "弘前市議会の一般質問と市の最初の答弁の要点を、テーマや議員名などから探せる非公式サイトです。公式会議録をAIで整理し、各項目に該当箇所へのリンクを付けています。",
    status: "公開中",
    url: "https://hirosaki-gikai-index.lab-2.jp",
  },
  {
    slug: "hirosaki-pop-map",
    name: "弘前市 町名別人口推移マップ",
    tier: "sites",
    group: "public-data",
    description:
      "弘前市の509町丁の人口・世帯数の推移（2007〜2026年）と年齢構成を、地図で見られる非公式サイトです。市のオープンデータと国勢調査の町丁境界などをもとに作成しています。",
    status: "公開中",
    url: "https://hirosaki-pop-map.lab-2.jp",
  },
  {
    slug: "hirosaki-facilities",
    name: "弘前市 公共施設の計画一覧",
    tier: "sites",
    group: "public-data",
    description:
      "弘前市の公民館や交流センターなど48施設について、個別施設計画の現行版と改定案（2026年12月公表）を見比べられる非公式サイトです。各項目に出典の資料名とページを付けています。",
    status: "公開中",
    url: "https://hirosaki-facilities.lab-2.jp",
  },
  {
    slug: "aomori-polifunds-index",
    name: "青森県 政治資金収支報告書 索引",
    tier: "sites",
    group: "public-data",
    description:
      "青森県選挙管理委員会が公開する令和7年分の政治資金収支報告書（748団体）を、団体名や地域などから探せる非公式サイトです。数値は公式Excelのままで、各団体に公式PDFへのリンクを付けています。",
    status: "公開中",
    url: "https://aomori-polifunds-index.lab-2.jp",
  },
  {
    slug: "page-text-editor",
    name: "Next.js Page Text Editor",
    tier: "tools",
    description:
      "ローカルで動かしている Next.js サイトの文言や Metadata を、プレビュー画面から編集し、ソースファイルに保存するツールです。デスクトップ版の Chrome / Edge で動作し、ファイルはサーバーに送信しません。",
    status: "公開中",
    url: "https://page-text-editor.lab-2.jp",
  },
  {
    slug: "mochibun-calc",
    name: "持分の検算",
    tier: "tools",
    description:
      "共有持分の合計が1になるかを、分数のまま検算するツールです。登記の表記での入力と、登記事項証明書の画像の読み取りに対応しています。入力内容はサーバーに送信・保存しません。",
    status: "公開中",
    url: "https://mochibun-calc.lab-2.jp",
  },
  {
    slug: "pdf-tools",
    name: "PDF Tools",
    tier: "tools",
    description:
      "PDFの表示、結合、分割、書き込み、フォーム入力ができるツールです。処理は端末内で完結し、ファイルはサーバーに送信しません。",
    status: "公開中",
    url: "https://pdf-tools.lab-2.jp",
  },
  {
    slug: "lif",
    name: "Lif",
    tier: "apps",
    description:
      "登記、固定資産、森林簿、契約書などの資料を、土地・建物ごとに整理する管理アプリです。家業の実務から作りました。Windows 用のローカル版は無料、登録不要で、データはパソコン内に保存されます。",
    status: "公開中",
    url: "https://lif.lab-2.jp",
    links: [
      { label: "紹介ページ", url: "https://lif.lab-2.jp" },
      { label: "Microsoft Store", url: "https://apps.microsoft.com/detail/9n1z0ml2wfd9?hl=ja-JP&gl=JP" },
    ],
  },
  {
    slug: "babylog",
    name: "育児きろく",
    tier: "apps",
    description:
      "授乳・おむつ・沐浴・生活リズムなどを記録・共有し、受診時に伝えやすい形式で出力するアプリです。家族間で使っています。",
    status: "デモ公開",
    url: "https://babylog-demo.lab-2.jp",
    demoPassword: "demo",
    demoNote:
      "デモの記録は共有となっており、毎日0時（日本時間）にサンプルデータにリセットされます。",
  },
];
