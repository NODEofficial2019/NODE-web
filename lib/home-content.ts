export type NewsCategory = 'works' | 'report' | 'event' | 'release'

export const newsCategories: Record<NewsCategory, string> = {
  works: 'ワークス',
  report: 'レポート',
  event: 'イベント',
  release: 'お知らせ',
}

export type NewsItem = {
  date: string
  category: NewsCategory
  title: string
  url: string
}

const NEWS_INDEX = 'https://node-labo.com/newsandtopics/'

export const newsItems: NewsItem[] = [
  {
    date: '2026-09-14',
    category: 'event',
    title: '9月18日（金）Brand Summit Autumn 2026 に当社 代表取締役 金が登壇します',
    url: NEWS_INDEX,
  },
  {
    date: '2026-06-23',
    category: 'release',
    title: '大和・高知工科大学・NODEが産学連携で新ギフトサービス創出プロジェクトを推進。学生が市場分析からサービス企画、試作品開発まで挑戦',
    url: NEWS_INDEX,
  },
  {
    date: '2026-03-11',
    category: 'report',
    title: 'ARC\u2019TERYX、YETIほか エージェンティック・コマース時代のCXはNYの実店舗にどう実装されている？【米国現地レポート】（Agenda Note寄稿）',
    url: NEWS_INDEX,
  },
  {
    date: '2026-03-09',
    category: 'report',
    title: 'エージェンティック・コマース時代のCX 〜 キーワードは「フライホイール型CX」「Authenticity」「店舗のブランド体験メディア化」【NRF2026レポート】（Agenda Note寄稿）',
    url: NEWS_INDEX,
  },
  {
    date: '2026-02-16',
    category: 'works',
    title: 'Co-marketingはシーン開発へ ～“洋酒は難しい”をひっくり返す。ドンキ×メーカーで仕掛ける共創マーケティング、を掲載',
    url: 'https://node-labo.com/works/',
  },
  {
    date: '2026-02-06',
    category: 'event',
    title: 'マーケティング・テクノロジーフェア 東京 2026にNODEが出展します',
    url: NEWS_INDEX,
  },
]

export const newsIndexUrl = NEWS_INDEX

export const clientVoices = [
  {
    company: 'サントリーホールディングス',
    role: '執行役員 デジタル本部長・ＤＸ戦略 部長',
    name: '室元 隆志 様',
    image: '/images/2352_image.jpeg',
    highlight: '戦略の方向性だけでも相談できる',
    quote:
      'NODEのさまざまな知見と経験を持った識者ネットワークをいつも重宝させてもらっています。解決の方向性と、具体的かつ高度なソリューションがセットになっているところが非常にありがたく、また、ソリューション部隊を固定的に抱えていないので、戦略の方向性だけでも相談できるところがユニークだと思います。',
  },
  {
    company: '住友生命保険相互会社',
    role: 'ブランドコミュニケーション部長',
    name: '山中 斉 様',
    image: '/images/2354_image.jpeg',
    highlight: '実行レベルまで、共に考え共に汗を流してくれる',
    quote:
      'ロジカルなソリューションを提案してくれるコンサルティング会社はたくさんありますが、直面する最大の悩みは、そのソリューションについてどのように社内の理解・共感を得て、いかに実行に移していくかです。NODEの最大の魅力は、そうした実行レベルまで共に考え、共に汗を流してくれるコミットメントの強さです。「一緒に仕事をしてよかった」と心から思わせてくれるプロ集団だと思います。',
  },
  {
    company: '電通コンサルティング',
    role: '代表取締役 社長執行役員／NODE 客員ディレクター',
    name: '八木 克全 様',
    image: '/images/2361_image.jpeg',
    highlight: 'ビジネス推進に必要な領域すべてにコミット',
    quote:
      '顧客の気持ちや行動を動かす事を、事業会社の業務でどう受け止めるか、そしてその動きを、サービスモデル上のどのKPI数字で捕捉し、業務推進できる組織に変革するか。現実にビジネスを推進する上で必要となる領域全てにコミット頂いており、非常に頼もしく感じています。',
  },
  {
    company: 'アンダーワークス',
    role: '代表取締役',
    name: '田島 学 様',
    image: '/images/2356_image.jpeg',
    highlight: '泥臭い実行部分も、一緒に取り組んでくれる',
    quote:
      'NODEの持つ幅広いビジネスネットワークと経営変革に対する強いコミットメントで、弊社の事業拡大へ多大に貢献をくださっています。特に、戦略・企画・構想だけでなく、泥臭い実行部分も一緒になって取り組んで頂けることが、新たな取組みを成功させていく上で最も価値につながっている部分だと強く思います。',
  },
  {
    company: 'Success-lab',
    role: '創業者 代表取締役',
    name: '弘子 ラザヴィ 様',
    image: '/images/2359_image.jpeg',
    highlight: '日本企業のサクセスを知りぬいている',
    quote:
      'NODEの強みは『日本企業のサクセスを知りぬいている』点です。一人ひとりが「何としてもお客さまに変革してほしい」「良いものを共につくりたい」という強いこだわりで、日本初のカスタマーサクセスカンファレンスに情熱と活力をもたらしてくれました。日本の未来に向け、引き続きNODEと連携し日本流カスタマーサクセスを追求するコミュニティを創っていきたいと思います。',
  },
]
