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
      "一つの出来事を、資料から出来事・状況・立場・主観などに整理し、複数の見方でたどるサイトです。parallax では見る期間や範囲、目線を切り替えたときの捉え方の違いを、umwelten では立場ごとの認識と主観のつながりを、試作の doxa では説の位置づけの時期による移り変わりを表示します。歴史事実の確認を目的とするものではありません。",
    status: "試作公開",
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
      "水辺や雪山など八つの景色に触れて音や波紋、こだまを響かせ、返ってくる響きに音を重ねて遊べるサイトです。宵の湖や苔の沢、冬木立、雪嶺などの景色は描きかえてしおりに残せるほか、合わせ遊びで作ったリズムの聴き比べや共有コードでのやり取りもできます。演奏や合奏の記録はブラウザ内にだけ残ります。",
    status: "公開中",
    url: "https://awai.lab-2.jp",
  },
  {
    slug: "hirosaki-event-map",
    name: "弘前・周辺9市町村 イベントマップ",
    tier: "sites",
    group: "public-data",
    description:
      "弘前市および隣接8市町村（黒石市・平川市・つがる市・大鰐町・藤崎町・板柳町・鶴田町・西目屋村）の公的イベントと地域・民間イベントを、地図と日付で一覧できる非公式サイトです。自治体や観光協会・公共施設の公開情報を定期取得するほか、事前登録いただいたInstagramアカウントのうち指定ハッシュタグが付いた投稿のみを取り込む仕組みにしています。個人アカウントや単発開催向けの投稿フォームも備えており、各イベントには一次情報へのリンクを併記しています。",
    status: "公開中",
    url: "https://hirosaki-event-map.lab-2.jp",
    links: [
      { label: "使い方・掲載ガイド", url: "https://hirosaki-event-map.lab-2.jp/guide" },
    ],
  },
  {
    slug: "party-compare",
    name: "政党比較",
    tier: "sites",
    group: "public-data",
    description:
      "日本の国政政党について、理念・政策（安全保障、原発、憲法など）、組織、政治とお金に関する立場や記録を共通の項目で整理し、根拠とした資料へのリンクとともに一覧にしているサイトです。優劣や特定の評価軸による政党の位置づけ、立場による色分けなどはしない方針です。",
    status: "公開中",
    url: "https://party-compare.lab-2.jp",
  },
  {
    slug: "aomori-municipality-compare",
    name: "青森県 自治体比較",
    tier: "sites",
    group: "public-data",
    description:
      "青森県の全40市町村について、人口・世帯、財政、子育て支援、教育・文化、医療・福祉、仕事・産業など47項目の公表データを共通の基準で整理し、任意の市町村・項目を選んで比較やCSV出力ができるサイトです。すべての値に国や県の一次資料と該当箇所（シート・セルやPDFページ）へのリンクを併記しています。優劣や順位、値の大小による色分けはしない方針です。",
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
      "弘前市議会の本会議で行われた一般質問と市の最初の答弁の要点を、テーマやキーワード、議員名から探せる非公式サイトです。公式会議録をもとにAIで整理し、すべての項目に該当箇所へのリンクを併記しています。特定の評価や立場に偏らない、中立的な情報整理のあり方を方針としています。",
    status: "公開中",
    url: "https://hirosaki-gikai-index.lab-2.jp",
  },
  {
    slug: "hirosaki-pop-map",
    name: "弘前市 町名別人口推移マップ",
    tier: "sites",
    group: "public-data",
    description:
      "弘前市の509の町丁について、2007年から2026年までの人口・世帯数の推移と年齢構成を地図でたどれる非公式サイトです。弘前市のオープンデータ（住民基本台帳ベースの町名別人口・年齢階層別人口）と国勢調査の町丁境界などをもとに作成し、町どうしの比較や、基準年を変えた増減の表示、町ごとの人口ピラミッドを見ることができます。世界・日本・青森県までの範囲の切り替えや、弘前市の友好都市（斜里町・太田市・台南市）の人口推移にも対応しています。",
    status: "公開中",
    url: "https://hirosaki-pop-map.lab-2.jp",
  },
  {
    slug: "hirosaki-facilities",
    name: "弘前市 公共施設の計画一覧",
    tier: "sites",
    group: "public-data",
    description:
      "弘前市公共施設個別施設計画のうち、公民館や交流センターなど市民文化系・社会教育系の48施設について、現行計画と意見募集時の改定案（2026年12月公表）の記載を施設ごとに見比べられる非公式サイトです。各項目には出典とした市の公表資料と該当ページを併記し、施設の所在する町の人口推移は人口マップで確認できます。資料の記載を整理することを方針としています。",
    status: "公開中",
    url: "https://hirosaki-facilities.lab-2.jp",
  },
  {
    slug: "aomori-polifunds-index",
    name: "青森県 政治資金収支報告書 索引",
    tier: "sites",
    group: "public-data",
    description:
      "青森県選挙管理委員会が公開している令和7年分政治資金収支報告書（現存4区分・全748団体）について、公式Excelの数値をそのまま整理し、団体名や区分・地域などから探せる非公式サイトです。すべての団体に元の公式PDFと県選管ページへのリンクを併記し、訂正があった報告書には訂正日を明記しています。整理にあたっては、独自の解釈や評価を加えないよう心がけています。",
    status: "公開中",
    url: "https://aomori-polifunds-index.lab-2.jp",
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
    slug: "mochibun-calc",
    name: "持分の検算",
    tier: "tools",
    description:
      "相続等を重ねて分母が大きくなった共有持分を、登記の表記のまま入力するか、登記事項証明書の画像をOCRで読み取り、合計が1になるか検算します。小数に直さず分数のまま計算するため、桁が大きくても誤差が出ません。入力内容や解析対象登記情報は、サーバーには送信・保存されません。",
    status: "公開中",
    url: "https://mochibun-calc.lab-2.jp",
  },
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
    slug: "lif",
    name: "Lif",
    tier: "apps",
    description:
      "登記、固定資産、森林簿、契約書など形式の異なる資料を項目ごとに整理し、土地・建物ごとに紐付けて一覧・検索・出力できる、不動産・森林の管理アプリです。家業の不動産・森林管理の実務から作りました。Windows 用のローカル版は Microsoft Store で無料公開しています。アカウント登録は不要で、データはお使いのパソコンに保存されます。資料はフォームから手入力できるほか、ご自身で用意した API キーを使って AI で読み取ることもできます。",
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
      "授乳・おむつ・沐浴・生活リズム等を記録・共有し、受診時に伝えやすい形式で出力するアプリです。アプリ名・アイコンの変更もできます。家族間で使っています。",
    status: "デモ公開",
    url: "https://babylog-demo.lab-2.jp",
    demoPassword: "demo",
    demoNote:
      "デモの記録は共有となっており、毎日0時（日本時間）にサンプルデータにリセットされます。",
  },
];
