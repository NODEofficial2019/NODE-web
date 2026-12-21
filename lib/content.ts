export const mainNav = [
  { label: 'Purpose', sub: '共感価値経営について', href: '/purpose/purpose' },
  { label: 'Approach', sub: 'パーパスを事業成果へ', href: '/approach' },
  { label: 'Lab', sub: 'Cases / Insights / Dialogue', href: '/lab' },
  { label: 'Community', sub: 'ともにゆく仲間', href: '/community' },
]

export const subNav = [
  { label: 'Contact', href: '/contact' },
]

export const heroCaseIds = ['sumitomo', 'tokyu', 'istyle']

export const pathSteps = [
  { step: 'STEP 1', verb: '共感する', desc: 'NODEが信じる、これからの経営のあり方', href: '/purpose/purpose', label: 'Purpose' },
  { step: 'STEP 2', verb: '理解する', desc: 'パーパスを事業成果に変える進め方', href: '/approach', label: 'Approach' },
  { step: 'STEP 3', verb: '確信する', desc: '経営の現場で成果を出した変革の実例', href: '/lab', label: 'Lab' },
  { step: 'STEP 4', verb: '関わる', desc: '組織を超えて、ともに挑む仲間たち', href: '/community', label: 'Community' },
]

// Set `image` to a file under /public (e.g. '/images/sanpo-yoshi.png') to replace the drawn diagram with a custom illustration.
export const sanpoYoshiVisual = {
  image: '',
  alt: '共感価値経営の循環図。自社・社会が顧客に共感される価値と体験を届け、顧客の共感と推奨がパートナーの機会を広げ、パートナーとの共創が自社と社会に新しい価値をもたらす。三者が価値を循環させながら共に成長する様子。',
}

export const sanpoYoshiFlows = [
  {
    from: '自社・社会',
    to: '顧客',
    label: '共感される価値を届ける',
    desc: '「誰かを幸せにしたい」という思いを込めた商品・サービスが、お客さまに共感される体験として届きます。',
    metric: '購入・継続率・顧客満足',
  },
  {
    from: '顧客',
    to: 'パートナー',
    label: '共感と推奨が広がる',
    desc: 'お客さまの共感と推奨が、取引先や協業パートナーにとっての新しい需要と事業機会を広げます。',
    metric: '推奨度（NPS）・取引の拡大',
  },
  {
    from: 'パートナー',
    to: '自社・社会',
    label: '共創が新しい価値を生む',
    desc: '組織や業界を越えた共創が、1社ではつくれない価値を生み、自社の成長と社会の豊かさへ還っていきます。',
    metric: '売上・利益・社員のやりがい',
  },
]

export const domains = [
  {
    id: 1,
    title: 'ユーザーリサーチ',
    catch: '顧客と社員の「心」を知る',
    desc: 'アンケートや行動データでは見えない、言葉にならない心の動きまで捉え、経営判断の確かな起点をつくります。',
    tag: '顧客・社員理解',
  },
  {
    id: 2,
    title: '共感と成果を両立するCX設計',
    catch: '共感が収益になる事業・体験をつくる',
    desc: 'パーパスを商品・サービス・接客の体験に落とし込み、社会への価値と事業の成果が同時に生まれる形を設計します。',
    tag: 'CX×EX循環',
  },
  {
    id: 3,
    title: '経営指標の再構成',
    catch: '共感への投資を、成果として測る',
    desc: '売上・利益に加え、顧客価値と従業員価値を測れる指標を整え、共感への投資を経営として説明できる状態にします。',
    tag: '経営指標',
  },
  {
    id: 4,
    title: '継続的PDCA伴走・EX活性化',
    catch: '社員の熱量を育て、現場を自走させる',
    desc: '社員のやりがいがお客さまへの価値に響き合う仕組みをつくり、自分たちで改善を回し続ける組織と人を育てます。',
    tag: '自走支援',
  },
]

export const focusThemes = [
  {
    id: 'wellbeing',
    label: 'ウェルビーイング',
    service: 'ウェルビーイング事業創造支援',
    desc: '健康、心の豊かさ、生きがい。人の幸せそのものが問われる時代に、それを事業とサービスの価値に変えていく。',
    tag: 'ウェルビーイング',
  },
  {
    id: 'sustainability',
    label: 'サステナビリティ',
    service: 'サステナビリティ事業創造支援',
    desc: '環境や社会のしくみを壊さず、人の幸せを持続的につくり続ける。その営みを、続けられる事業とサービスに変えていく。',
    tag: 'サステナビリティ',
  },
] as const

export type ThemeId = (typeof focusThemes)[number]['id']

export type KpiValueId = 'economic' | 'customer' | 'employee'

export const stakeholderIssues: {
  issue: string
  domains: number[]
  kpis: { value: KpiValueId; metric: string }[]
  effect: string
  caseId?: string
}[] = [
  {
    issue: '共感や満足度といった感覚的な指標が、どう事業の成果に結びつくのかわからない',
    domains: [3, 1],
    kpis: [
      { value: 'customer', metric: 'NPS（推奨度）' },
      { value: 'economic', metric: 'LTV・売上' },
    ],
    effect:
      '自社の顧客データで「推奨度が上がると、どれだけ継続率や売上が変わるか」を検証し、感覚的な指標を、収益と結びついた経営指標として定義します。',
    caseId: 'sumitomo',
  },
  {
    issue: '社会価値への投資を、取締役会や株主に説明しきれない',
    domains: [3, 2],
    kpis: [
      { value: 'customer', metric: 'ウェルビーイング実感' },
      { value: 'economic', metric: '資本効率・時価総額' },
    ],
    effect:
      'パーパスから収益までの因果の道筋を描き、非財務への投資を「将来の経済価値」として説明できる指標体系を整えます。',
    caseId: 'tokyu',
  },
  {
    issue: 'AIで効率化は進んだが、競合との差が見えにくくなった',
    domains: [1, 2],
    kpis: [
      { value: 'customer', metric: 'NPS（推奨度）' },
      { value: 'economic', metric: '売上・利益' },
    ],
    effect:
      '言葉にならない顧客の本音から、真似されにくい体験価値を見つけ、価格競争に頼らない成長の柱を設計します。',
    caseId: 'istyle',
  },
  {
    issue: '顧客が本当に何に心を動かされているのか、データからは見えない',
    domains: [1],
    kpis: [{ value: 'customer', metric: 'ウェルビーイング実感' }],
    effect:
      '定量データに加え、深層インタビューや感性の分析で「なぜ選ばれるのか」を言語化し、打つべき施策を明確にします。',
    caseId: 'sumitomo',
  },
  {
    issue: '短期の売上目標に追われ、中長期の顧客関係づくりが評価されない',
    domains: [3, 4],
    kpis: [
      { value: 'customer', metric: 'NPS（推奨度）' },
      { value: 'economic', metric: 'LTV' },
    ],
    effect:
      '短期の売上と並べて、推奨度やLTVといった先行指標を追う仕組みをつくり、中長期の取り組みを正当に評価できるようにします。',
    caseId: 'tokyu',
  },
  {
    issue: '新しい施策やサービスが単発で終わり、現場に定着しない',
    domains: [4, 2],
    kpis: [
      { value: 'employee', metric: 'やりがい・熱狂度' },
      { value: 'economic', metric: '売上・利益' },
    ],
    effect:
      '小さく試して成果を証明し、改善サイクルと担い手の育成をセットで回すことで、施策を現場の仕事として根づかせます。',
    caseId: 'jt',
  },
  {
    issue: 'パーパスを策定したが、社員の行動や事業成果につながっていない',
    domains: [4, 2],
    kpis: [
      { value: 'employee', metric: 'eNPS' },
      { value: 'customer', metric: 'NPS（推奨度）' },
    ],
    effect:
      'パーパスを社員一人ひとりの「仕事の意味」に翻訳し、お客さまへの価値提供の場面と結びつけることで、行動と成果の変化を測れるようにします。',
    caseId: 'tokyu',
  },
  {
    issue: 'エンゲージメント施策が、事業の成果と切り離されてしまっている',
    domains: [4, 3],
    kpis: [
      { value: 'employee', metric: 'eNPS' },
      { value: 'customer', metric: 'NPS（推奨度）' },
      { value: 'economic', metric: '売上・利益' },
    ],
    effect:
      '従業員価値 → 顧客価値 → 経済価値のつながりを指標で可視化し、人への投資が事業成果に効いていることを示せるようにします。',
    caseId: 'tokyu',
  },
]

export const kpiValues = [
  {
    id: 'economic',
    title: '経済価値',
    metrics: ['売上・利益', '資本効率', '時価総額'],
    question: '共感への投資は、事業の成果として返ってきているか？',
    sample: 72,
  },
  {
    id: 'customer',
    title: '顧客価値',
    metrics: ['NPS（推奨度）', 'ウェルビーイング実感'],
    question: 'お客さまは、この会社を誰かに勧めたいと思っているか？',
    sample: 64,
  },
  {
    id: 'employee',
    title: '従業員価値',
    metrics: ['eNPS', 'やりがい・熱狂度'],
    question: '社員は、自分の仕事に誇りとやりがいを感じているか？',
    sample: 58,
  },
]

export const researchFoundation = {
  label: '方針を深めるリサーチ',
  title: 'ユーザーリサーチ',
  body: 'お客さまや社員の声を捉え、方針立案ディスカッションの問いを深めます。',
}

export const serviceMenus = [
  {
    no: '01',
    title: '共感価値経営 方針立案ディスカッション',
    role: '中心にある方針',
    question: 'どんな人たちに・どんな共感を・どんな数字で達成するか',
    items: ['パーパス・ブランドディスカッション', 'KGI・KPI立案支援（社会価値を数値化する設計）', '経営層向け勉強会'],
  },
  {
    no: '02',
    title: '顧客・価値づくり支援',
    role: 'お客さまとともに',
    items: ['お客さまの体験デザイン（知る・続ける・ファンになる）', 'AI等を活用した高速プロトタイプ開発・検証', '実証実験の伴走支援'],
  },
  {
    no: '03',
    title: '従業員・組織づくり支援',
    role: '社員とともに',
    items: ['社員の意識調査（eNPS・変革意欲）', '人材育成・パーパス浸透', '変革推進チームの立ち上げ（ミドルマネジメント伴走）'],
  },
  {
    no: '04',
    title: '共創・仲間づくり支援',
    role: 'パートナーとともに',
    items: ['小売・メーカーの共同マーケティング支援', '異業種共創・共感価値経済圏の拡大支援', '取引先を通じてお客さまへ届ける拡大支援（BtoBtoC）'],
  },
]

export const trialPacks = [
  { period: '2週間', title: 'クイックユーザー調査', body: 'お客さまの本音と、共感が止まっている場所をすばやく見える化します。' },
  { period: '3週間', title: 'クイックプロトタイプ 開発＆検証', body: 'アイデアをAIも使って形にし、お客さまの反応で確かめます。' },
  { period: '4週間', title: 'クイックPBL', body: '実際の課題に取り組みながら、自分たちで回せるチームを育てます。' },
  { period: '単発〜', title: '経営層向け勉強会', body: '共感価値経営の考え方と事例を、経営層で共有する場をつくります。' },
]

export const processStages = [
  { id: 'vision', label: '構想', en: 'Vision' },
  { id: 'proof', label: '実証', en: 'Proof' },
  { id: 'implement', label: '実装・自走', en: 'Implement' },
]

export const processPhases: {
  stage: string
  title: string
  node: string
  client: string
  topics?: string[]
  trial?: string
}[] = [
  {
    stage: 'vision',
    title: '方針立案ディスカッション',
    node: '発注やRFPを前提にせず、経営・事業の悩みをそのまま伺い、問いを立てながら議論すべき論点を整理',
    client: '何から変革に着手すべきか、経営としての論点がそろっている',
    topics: [
      '自社にとっての「共感価値」とは何か',
      'どの事業から変革に着手すべきか',
      '社会価値への投資を、どう成果として測り説明するか',
      '社内の誰を、どう巻き込むべきか',
    ],
    trial: '経営課題・仮説ディスカッション／経営層向け勉強会',
  },
  {
    stage: 'vision',
    title: '現状把握・ユーザーリサーチ',
    node: '経営層・社員・お客さまの声を聞き、共感が生まれている所と止まっている所を可視化',
    client: '経営と現場が、同じ事実をもとに課題を語れている',
    trial: '2週間クイック顧客理解調査',
  },
  {
    stage: 'vision',
    title: '変革構想',
    node: 'パーパスから、新しい事業・サービスと収益までの道筋を描く',
    client: '目指す姿と進む道筋に、経営と現場が合意している',
  },
  {
    stage: 'proof',
    title: 'プロトタイピング',
    node: '新しい体験や業務を、AIも使ってすばやく試作し、お客さまと社員の反応で磨き込む',
    client: '仮説を自分たちで立て、反応から学ぶ進め方を体感している',
    trial: '3週間クイックプロトタイプ開発＆検証',
  },
  {
    stage: 'proof',
    title: '実証実験',
    node: '実際の商用環境で施策を動かし、事業成果として効果を証明',
    client: '本格投資の判断を、成果の裏づけをもって行えている',
  },
  {
    stage: 'implement',
    title: '本格展開・実装',
    node: '成果の出た施策を事業と組織に実装し、パーパス浸透（インナーブランディング）とあわせて現場に根づかせる',
    client: '現場が「自分ごと」として施策を運用し始めている',
  },
  {
    stage: 'implement',
    title: '自走化・継続改善',
    node: '改善サイクルの業務設計と、実践を通じた人材育成（PBL・OJT）で、自分たちで回せる状態をつくる',
    client: '生まれた価値を確かめながら、自分たちで改善を回し続けている',
    trial: '4週間クイックPBL（課題解決型の研修）',
  },
]

export const caseOrigins = {
  economic: {
    label: '経済起点',
    title: '事業起点アプローチ',
    balance: '経済価値 ＞ 社会価値',
    desc: '既存の事業に、社会価値を組み込んでいく。',
  },
  social: {
    label: '社会起点',
    title: '社会起点アプローチ',
    balance: '経済価値 ＜ 社会価値',
    desc: '社会活動を、持続できる収益モデルへ変えていく。',
  },
} as const

export type CaseOrigin = keyof typeof caseOrigins

export type CaseItem = {
  id: string
  origin: CaseOrigin
  client: string
  title: string
  image: string
  themes: ThemeId[]
  domains: number[]
  summary: string
  empathy: { parties: string[]; body: string }
  created: string
  supports: string[]
  outcomes: { economic: string; social: string }
  background: string
  approach: string
  outcome: string
  learning: string
  sourceUrl: string
}

export const cases: CaseItem[] = [
  {
    id: 'sumitomo',
    origin: 'economic',
    sourceUrl: 'https://node-labo.com/works/05/',
    client: '住友生命保険相互会社',
    title: '保険を「健康に寄り添い続ける存在」へ。信頼から生まれた、新しい顧客体験',
    image: '/images/4498_image.jpeg',
    themes: ['wellbeing', 'sustainability'],
    domains: [1, 2],
    summary:
      '健康増進型保険「Vitality」を、お客さまの健康に人として寄り添い続けるサービスへ。社員とお客さまの信頼関係を起点に、新しいカスタマーサクセスのかたちを共創しました。',
    empathy: {
      parties: ['社員', 'お客さま', '社会'],
      body: '社員が「人として寄り添う」接点を通じて、お客さまの健康への思いに共感。生まれた信頼が、次の相談と健康増進という社会の価値へ巡りはじめた。',
    },
    created: '健康に寄り添い続けるカスタマーサクセス体験と、それを全社で育てるデジタル横断組織',
    supports: ['1,400名のモニター実証', 'ユーザーリサーチ', 'プロトタイピング', 'NPS・相談意向の測定'],
    outcomes: {
      economic: '相談意向 37% → 76%。営業成果につながる顧客接点を拡大',
      social: 'NPS +31pt。お客さまの健康増進に、人として寄り添う関係を実現',
    },
    background:
      'ウェルビーイングを経営の中心に据える住友生命様。健康増進型保険「Vitality」の価値を、お客さまとの長期的な信頼関係と事業成果の両方につなげたい。一方で、営業成果との折り合いや技術先行の施策など、多くの壁があった。',
    approach:
      '「顧客を察し、人として寄り添う」接点をお客さま・社員とともに試作。1,400名のモニター顧客との実証を通じて反応を確かめ、体験を磨き込んだ。',
    outcome:
      'お客さまとの信頼関係が深まり、成果をもとにデジタル横断組織が結成。寄り添う体験づくりが全社的な取り組みへと広がった。',
    learning: 'デジタル施策より先に「人としての信頼づくり」が関係を強くする、という学びを社内で共有できた。',
  },
  {
    id: 'tokyu',
    origin: 'economic',
    sourceUrl: 'https://node-labo.com/works/07/',
    client: '東急リゾーツ＆ステイ株式会社',
    title: '満足の先の「感動」を、会員とスタッフがともに創るリゾート体験へ',
    image: '/images/6137_image.jpeg',
    themes: ['wellbeing'],
    domains: [2, 3, 4],
    summary:
      '東急ハーヴェストクラブで、会員の感動とスタッフのやりがいが響き合う体験づくりを共創。現場が自ら感動を生み出し続ける仕組みをつくりました。',
    empathy: {
      parties: ['スタッフ', '会員', '地域'],
      body: '会員の感動の声がスタッフに届き、それが次のおもてなしへのやりがいになる。感謝が現場を巡り、感動体験を生み続ける循環が生まれた。',
    },
    created: '会員とスタッフの声から言語化した「感動体験の型」と、現場が自ら磨き続ける体験づくりの仕組み',
    supports: ['会員・スタッフの声の分析', 'ウェルビーイング指標', '現場との改善伴走'],
    outcomes: {
      economic: '日本全国でもっとも会員CXの高いクラブへ。継続・推奨の基盤を強化',
      social: 'スタッフのやりがい実感が高まり、会員の感動体験を生む現場に',
    },
    background:
      '会員制リゾートとして高い満足度を得ながらも、「満足」の先にある感動体験と、それを支えるスタッフの熱量をどう高めるかが課題だった。',
    approach:
      '会員とスタッフ双方の声を起点に、感動体験の型をともに言語化。現場スタッフと一緒に試しては磨くことを繰り返し、体験とやりがいが響き合う仕組みをつくった。',
    outcome: '会員の感動体験とスタッフのやりがい実感が、互いを高め合う関係へと変わった。',
    learning: 'CXの質は、スタッフが自分の仕事に誇りを持てるかどうかと強く結びついている。',
  },
  {
    id: 'jt',
    origin: 'economic',
    sourceUrl: 'https://node-labo.com/works/04/',
    client: '日本たばこ産業株式会社',
    title: '顧客と事業部、経営を一つの顧客像でつなぐ「共創のハブ」を社内に生み出す',
    image: '/images/2514_image.jpeg',
    themes: ['sustainability'],
    domains: [3, 4],
    summary:
      '部門を越えて顧客への共感を共有し、事業部と経営がともに意思決定できる組織へ。社内のキーパーソンとともに、新しいチームを立ち上げました。',
    empathy: {
      parties: ['お客さま', '事業部', '経営'],
      body: 'お客さまの声と心の動きを部門を越えて共有。事業部と経営が同じ顧客像に共感し、ともに次の打ち手を考える関係が生まれた。',
    },
    created: '顧客理解と事業の意思決定をつなぐ、部門横断のマーケティング・インテリジェンスチーム',
    supports: ['顧客理解の仕組みづくり', 'データ活用', '組織・役割設計'],
    outcomes: {
      economic: '顧客理解にもとづいて、事業の意思決定ができる仕組みを確立',
      social: '部門を越えた横断チームが自走し、事業部と経営をつなぐ存在に',
    },
    background: '市場の変化に対応し、お客さまへの理解をもとに部門を越えて意思決定できる組織が求められていた。',
    approach: '社内のキーパーソンとともに、新しいチームの役割と運用の型を共創。部門を越えて顧客像を共有する場をつくった。',
    outcome: 'チームが自走し、事業部と経営をつなぐ役割を担うようになった。',
    learning: '',
  },
  {
    id: 'istyle',
    origin: 'economic',
    sourceUrl: 'https://node-labo.com/works/08/',
    client: 'アイスタイル×NODE',
    title: '生活者とブランドが共感でつながる、共創マーケティングの新会社を立ち上げる',
    image: '/images/6779_image.jpeg',
    themes: ['wellbeing', 'sustainability'],
    domains: [1, 2, 4],
    summary:
      '生活者の思いや感性をブランドが受け止め、ともに商品や体験を磨いていく。その共創を事業にするため、アイスタイルとNODEで新会社を共同設立しました。',
    empathy: {
      parties: ['生活者', 'ブランド', 'パートナー企業'],
      body: '生活者のクチコミや感性に込められた思いをブランドが受け止め、ともに商品や体験を磨く。生活者・ブランド・両社が価値を分かち合う共創が生まれた。',
    },
    created: '共創マーケティングを担う新会社「アイスタイルデータコンサルティング株式会社」',
    supports: ['購買・クチコミデータ', '感性データの分析', 'AI活用'],
    outcomes: {
      economic: '新会社を共同設立し、共創マーケティングという新たな事業を創出',
      social: '生活者の声と感性を、ブランドとの共創に活かす企業横断の基盤を構築',
    },
    background: '生活者の声や感性を、ブランドと生活者がともに価値をつくる共創へとつなげたい。',
    approach: '両社の強みを持ち寄り、共同で新会社を設立。生活者の声から「兆し」をつかみ、ブランドとの共創に活かす仕組みを推進。',
    outcome: '',
    learning: '',
  },
]

export const insightThemes = ['ウェルビーイング', 'サステナビリティ', 'ウェルビーイング × サステナビリティ'] as const

export const insights: {
  kind: string
  theme: (typeof insightThemes)[number]
  title: string
  summary: string
  date?: string
  image: string
  url: string
}[] = [
  {
    kind: '調査レポート',
    theme: 'ウェルビーイング',
    url: 'https://node-labo.com/column/',
    title: '生活者の「心の動き」から読む、次の市場の兆し',
    summary:
      '人はいま、何に心を動かされ、何にお金と時間を使いたいのか。独自の調査・分析から、時代の変化と生活者の本音を読み解き、経営・事業の「次の一手」を考える材料にします。',
    image: '/images/banner-insights.jpeg',
  },
  {
    kind: 'コラム',
    theme: 'ウェルビーイング × サステナビリティ',
    url: 'https://node-labo.com/column/19/',
    title: '“Co-Marketing”という新しい打ち手 ― 単体CXの限界を超える',
    summary: '1社だけの顧客体験改善には限界がある。思いの近い企業どうしが体験を持ち寄る、共感価値経済圏の広げ方を考えます。',
    date: '2026.02.05',
    image: '/images/326_thumbnail.png',
  },
  {
    kind: '視察レポート',
    theme: 'ウェルビーイング',
    url: 'https://node-labo.com/column/18/',
    title: '熱を生む国の“お店”から考える、これからの買い物体験 ― 韓国視察現地レポート',
    summary: '人が集まり、熱が生まれる売り場には何があるのか。現地の店舗から、共感が購買につながる体験の条件を探ります。',
    date: '2026.01.09',
    image: '/images/328_thumbnail.jpeg',
  },
  {
    kind: 'コラム',
    theme: 'ウェルビーイング',
    url: 'https://node-labo.com/column/14/',
    title: 'AI時代に効果的なUX設計の3ステップ ― ユーザニーズを外さない秘訣',
    summary: '合理性がコモディティ化するAI時代に、言葉にならない顧客の本音をどう捉え、体験の設計に活かすか。',
    date: '2024.06.27',
    image: '/images/331_thumbnail.jpeg',
  },
  {
    kind: '対談',
    theme: 'サステナビリティ',
    url: 'https://node-labo.com/column/13/',
    title: 'サステナビリティをどうマネタイズするのか ― 金 均 × 菱木信介',
    summary: '社会価値と経済価値は、どうすれば両立できるのか。サステナビリティを事業の成果につなげる道筋を語り合います。',
    date: '2024.05.07',
    image: '/images/327_thumbnail.jpeg',
  },
]

export const wellbeingLab = {
  name: 'Well-living Lab',
  ja: 'ウェルリビングラボ',
  url: 'https://well-living-lab.life/',
  question: 'より良く生きるために、社会価値と経済価値をどう折り合わせるか。',
  body: 'NODEが運営する、ウェルビーイングと共感価値の先行研究のメディア・取り組みです。社会課題に向き合う起業家やビジネスリーダー、研究者が組織や立場を越えて集まり、人の幸せを事業として持続させる方法を、対話と実践を通じて探っています。ここで生まれた問いと知見が、NODEのクライアント支援の土台になっています。',
  points: [
    { en: 'Dialogue', ja: '社会起業家・実践者との対話と共創' },
    { en: 'Research', ja: 'ウェルビーイングに関する調査・研究' },
    { en: 'Project', ja: '社会価値と経済価値を両立させる事業の実験' },
  ],
}

export type NodeSide = 'core' | 'economic' | 'social'

export const nodeSides: Record<NodeSide, { en: string; label: string; role: string; desc: string }> = {
  core: {
    en: 'Core NODE',
    label: 'コアノード',
    role: '思想とビジネスモデルの共有者',
    desc: '実践の場を運営し、クライアントとともに経済価値と社会価値の両立に責任を持つ、NODEの経営陣と社員です。',
  },
  economic: {
    en: 'Open NODE',
    label: '経済価値を支える仲間',
    role: '事業成果づくりの支援',
    desc: '経営の知見、事業の基盤、協業の機会を持ち寄り、共感を売上・利益といった事業の成果へと変える力を支えます。',
  },
  social: {
    en: 'Open NODE',
    label: '社会価値を支える仲間',
    role: '社会への価値づくりの支援',
    desc: '社会課題の現場や次の世代とつながり、人の幸せにつながる価値の源泉と、その問いを支えます。',
  },
}

export type NodeMember = { name: string; role: string; photo?: string; quote?: string; interview?: string }

export const membersSourceUrl = 'https://node-labo.com/members'

const interviewSlugs: Record<string, string> = {
  '金 均': 'kon_hitoshi.html',
  '合田 未怜': 'goda_mirei.html',
  '豊永 泰士': 'toyonaga_taishi.html',
  '山内 健太郎': 'Kentaro_Yamauchi.html',
  '伊藤 英里': 'ito_eri.html',
  '細井 睦弘': 'mutsuhiro_hosoi.html',
  '井上 晃徳': 'akinori_inoue.html',
  '米川 諒': 'ryo_yonekawa.html',
  '足利 洋城': 'hiroki_ashikaga.html',
  '水戸部 雅史': 'masashi_mitobe.html',
  '鈴木 ゆき': 'yuki_suzuki.html',
  '市川 由佳': 'yuka_ichikawa.html',
  '林 美雨': 'miu_hayashi.html',
  '木﨑 知佑': 'tomosuke_kizaki.html',
  '嶋村 知美': 'tomomi_shimamura.html',
  '竹澤 幸': 'miyuki_takezawa.html',
  '相澤 利彦': 'aizawa_toshihiko.html',
  '竹内 崇也': 'takeuchi_takaya.html'
}

const m = (name: string, role: string, photo?: string, quote?: string): NodeMember => ({
  name,
  role,
  photo: photo ? `/images/members/${photo}` : undefined,
  quote,
  interview: interviewSlugs[name] ? `${membersSourceUrl}/${interviewSlugs[name]}` : undefined,
})

export const internStories = [
  {
    image: '/images/interns/4930_image.jpeg',
    href: `${membersSourceUrl}/internship2023_10`,
    title: '「人を幸せにする力」を身に付けるため、手を抜かず今を全力で',
    year: '2023',
    names: ['堀江 乃々夏', '鷲尾 早翔'],
  },
  {
    image: '/images/interns/4376_image.jpeg',
    href: `${membersSourceUrl}/internship2023_03`,
    title: '裁量が大きな環境の中で、任せられた仕事に全力でチャレンジ',
    year: '2023',
    names: ['岩田 翔真', '上杉 凪沙', '藤井 佑樹'],
  },
  {
    image: '/images/interns/3767_image.png',
    href: `${membersSourceUrl}/internship2022_02`,
    title: '正解がない問題に全力で挑んでいく。インターン生の変化',
    year: '2022',
    names: ['一戸 玲華', '金 浚晤', '前田 佳瑚'],
  },
  {
    image: '/images/interns/3723_image.png',
    href: `${membersSourceUrl}/internship2022_01`,
    title: '未来に向けてスキルを磨いていく。インターン生の奮闘',
    year: '2022',
    names: ['阿部 春葵', '木村 颯志', '苣野 響子'],
  },
  {
    image: '/images/interns/3550_image.jpeg',
    href: `${membersSourceUrl}/internship2021_2`,
    title: '進みたい道が見えてきた。インターン生の気付き',
    year: '2021',
    names: ['石澤 雄大', '立山 采澄'],
  },
  {
    image: '/images/interns/3460_image.jpeg',
    href: `${membersSourceUrl}/internship2021`,
    title: '顧客の声から仮説を立てる。インターン生の挑戦',
    year: '2021',
    names: ['大江 有紀', '中嶋 勇人', '米川 諒'],
  },
  {
    image: '/images/interns/2293_image.jpeg',
    href: `${membersSourceUrl}/hayashi_miu_kawakubo_sakutarou.html`,
    title: '努力の先にある喜びを。インターンの学びと成長',
    year: '2020',
    names: ['川久保 朔太朗', '林 美雨'],
  },
  {
    image: '/images/interns/2292_image.jpeg',
    href: `${membersSourceUrl}/aizawa_takahiko_kawasaki_mariko_sano_hana.html`,
    title: '必要とされる人になる。インターン生の夢と力',
    year: '2020',
    names: ['相澤 孝彦', '河崎 眞理子', '佐野 花'],
  },
]

export const nodeGroups: {
  id: string
  side: NodeSide
  title: string
  short: string
  desc: string
  members: NodeMember[]
}[] = [
  {
    id: 'management',
    side: 'core',
    title: '経営陣',
    short: '経営陣',
    desc: '共感価値経営の思想を掲げ、NODEという実践の場の舵を取ります。',
    members: [
      m('金 均', '代表取締役', '37.jpeg', '企業変革のために、人の「NODE」をつなぐ流儀'),
      m('下浦 敦史', '取締役COO'),
      m('合田 未怜', '取締役 コンサルティング事業担当', '12.jpeg', '諦めず、泥臭く。クライアントとユーザーの幸せを求めて'),
    ],
  },
  {
    id: 'consultants',
    side: 'core',
    title: 'コンサルタント',
    short: 'メンバー',
    desc: '経営と現場の間に立ち、クライアントの社員とともに汗をかきながら、共感価値経営への変革を成果まで運びます。',
    members: [
      m('菱木 信介', 'WELL-Living LAB ディレクター'),
      m('豊永 泰士', 'シニアディレクター', '39.jpeg', '約束以上の成果を。もがいて見つけた一つの答え'),
      m('山内 健太郎', 'ディレクター', '178.jpeg', 'コンサルの世界で、見習いからコンサートマスターへ'),
      m('三ツ石 史生', 'シニアマネージャー'),
      m('伊藤 英里', 'マネージャー', '47.jpeg', '立場を越えたアイデアで、顧客を幸せにするサービスを'),
      m('細井 睦弘', 'マネージャー', '146.jpeg', 'ミッドライフクライシスに葛藤しつつ、価値創出に力を尽くす'),
      m('井上 晃徳', 'マネージャー', '315.jpeg', '違いは摩擦か、それとも価値か'),
      m('加島 正幸', 'マネージャー'),
      m('米川 諒', 'シニアコンサルタント', '280.jpeg', 'チームや事業をリードできる人材になりたい'),
      m('足利 洋城', 'シニアコンサルタント', '278.jpeg', 'デザイン思考を実践し、仕事と人の縁をつないでいく'),
      m('水戸部 雅史', 'シニアコンサルタント', '303.jpeg', '仲間と補い合いながら、挑戦を未来の価値に変える'),
      m('土田 和秀', 'シニアコンサルタント'),
      m('片岡 里菜', 'シニアコンサルタント'),
      m('鈴木 ゆき', 'Webディレクター', '152.jpeg', '未体験の挑戦を続けて、自己の可能性を広げていく'),
      m('市川 由佳', 'コンサルタント', '208.jpeg', 'おしゃれなものの社会的価値を上げる第一人者になりたい'),
      m('林 美雨', 'コンサルタント', '282.jpeg', '思考と経験を積み上げ、いつか夢をかなえる'),
      m('木﨑 知佑', 'コンサルタント', '319.jpeg', 'クライアントと共に考え、前進を支える仕事の現在地'),
      m('眞山 明花', 'コンサルタント'),
      m('一戸 玲華', 'コンサルタント'),
      m('嶋村 知美', 'アクセラレーター', '266.jpeg', '人のサポートをしたい。常に成長し続けていたい'),
      m('竹澤 幸', 'アクセラレーター', '268.jpeg', '新しいことに挑戦して、仕事にワクワクしていたい'),
      m('森 匠史', 'アソシエイト'),
      m('原 千尋', 'アソシエイト'),
      m('植杉 香名子', 'アソシエイト'),
      m('志村 美羽', 'アソシエイト'),
      m('望月 絢斗', 'アソシエイト'),
    ],
  },
  {
    id: 'advisors',
    side: 'economic',
    title: '顧問・客員ディレクター・社外取締役',
    short: '顧問・客員',
    desc: '企業経営の最前線を歩んできた経営者・実務家が、思想を共有する個人協働者として、変革の方向性と事業成果づくりを支えます。',
    members: [
      m('相澤 利彦', '顧問・イノベーションプロデューサー／TSUNAGU・パートナーズ 代表取締役（元am/pmジャパン 代表取締役社長、元ダイエーCIO）', '40.jpeg', '情報、人、会社、そして歴史をつなぐ観察眼'),
      m('竹内 崇也', 'エグゼクティブディレクター／Q-inks 代表取締役（元デジタルガレージ 上級執行役員、元カカクコム 上席執行役員）', '42.jpeg', '人に価値をもたらす最後の一手はカルチャーを生み出す力'),
      m('佃 慎一郎', '社外取締役／STARTO ENTERTAINMENT 取締役COO（元アットコスメストア初代社長、元PPIH 執行役員/CDO）'),
      m('八木 克全', '客員ディレクター／電通コンサルティング 代表取締役 社長執行役員'),
      m('岸 和良', '客員ディレクター／住友生命保険 デジタル共創オフィサー'),
      m('三島 邦彦', '客員／Suiing 代表取締役（元電通グループ グロースオフィサー）'),
    ],
  },
  {
    id: 'partners',
    side: 'economic',
    title: '共同設立会社・パートナー企業',
    short: '共創パートナー企業',
    desc: '新しいソリューションをともに生み出す協業企業と、NODEの事業を支えるアライアンス企業です。',
    members: [
      m('アイスタイルデータコンサルティング', '共同設立会社'),
      m('電通コンサルティング', 'パートナー'),
      m('アンダーワークス', 'パートナー'),
      m('Success-lab', 'パートナー'),
      m('リテールAI研究会', '連携団体'),
    ],
  },
  {
    id: 'social-entrepreneurs',
    side: 'social',
    title: '社会起業家ネットワーク',
    short: 'Well-living Lab（社会起業家ネットワーク）',
    desc: '社会課題に向き合う起業家・実践者・研究者が集まるコミュニティの場です。ここで生まれる問いと知見が、NODEの支援の源泉になります。',
    members: [],
  },
  {
    id: 'talents',
    side: 'social',
    title: '次世代の担い手（インターン）',
    short: 'インターン・学生',
    desc: '学生インターンが実践の場に加わり、新しい世代の視点を持ち込みながら、「人のために働く」次の社会の担い手へと育ちます。インターンからNODEの社員になったメンバーもいます。',
    members: [],
  },
]

export const mvv = [
  {
    label: 'VISION',
    title: '人と人との意思をつなぎ、社会を変える',
    body: '誰かを幸せにできると信じて、自らの意志で動く。そして一人ひとりの意思の力を信じ、共創することで、皆が活きる世界をつくる。',
  },
  {
    label: 'MISSION',
    title: 'お客さまの真実から事業を前進させる',
    body: '人の心を豊かにする事業・サービスを机上から実践へ。「ユーザを想う人」と思いを共有し、共創・成果実証し、普及させる。',
  },
  {
    label: 'CULTURE',
    title: '強さを礎に、仕事に心を宿し、信頼と友情を育む',
    body: 'NODEは未来を想像する志を持つ仲間が自然と集まり、知恵や情熱、苦労を分かち合う場。利他の精神で信頼を育みながら、圧倒的な価値を生み出していく。',
  },
]

export const policies = [
  { word: 'オープン', title: 'でいよう', body: '組織や出自に関わらず、志を共有すれば皆仲間。知恵やノウハウを抱え込まず、分かち合います。' },
  { word: '未来', title: 'を創ろう', body: '完璧な準備より、早く実践し、失敗から学び、成功まで粘り強く進みます。' },
  { word: '優しさ', title: 'を持とう', body: '仕事とは、自分のためではなく、誰かのために行うもの。利他の心を大切にします。' },
  { word: '強さ', title: 'を持とう', body: '思いだけで終わらせない。ビジネスの成果から逃げず、最後までコミットします。' },
  { word: '友情', title: 'を育もう', body: '違いを面白がり、苦しみは分かち合う。仕事を通じて、信頼と友情を育みます。' },
]

export const ceoMessage = {
  name: '金 均',
  kana: 'こん ひとし',
  role: '代表取締役',
  photo: '/images/members/37.jpeg',
  career:
    'アクセンチュア、ICTソリューション・コンサルティング、ビービットを経て、2019年4月NODE創業。アンダーワークス 社外取締役など、各社の客員/エグゼクティブを兼務。複数の事業者が協働するコラボレーションの場を主宰。',
  links: [
    { label: '「パーパス時代の『越境人材』をはぐくむプロジェクト」の立ち上げにあたって', href: 'https://well-living-lab.life/activities/purpose_2023011701.html' },
    { label: '企業変革のために、人の「NODE」をつなぐ流儀', href: 'https://node-labo.com/members/kon_hitoshi.html' },
  ],
  paragraphs: [
    {
      heading: 'CX/DXを、机上から実践へ',
      body: [
        'NODEは、「人と人との意思をつなぎ、社会を変える」をテーマに、2019年4月に創業しました。',
        'CX/DXの鍵は、デジタル技術もありますが、それ以上に、人の思いが重要です。経営者、働いている人々、そしてパートナー会社の方々の「この会社を良い会社にしたい」「もっとお客さまに喜んでほしい」「仕事をもっとワクワクするものにしたい」という思いが原動力となり、チームで邁進できたとき、はじめてデジタル技術が意味あるものになり、企業変革へとつながると感じています。',
      ],
    },
    {
      heading: '企業の皆さまと、お客さまを幸せにするサービスを創りたい',
      body: [
        '私は、家族と過ごす時、友達と笑いあえた時、幸せを感じます。また、企業が努力をしている、仲間が頑張っていると感じられた時、私も頑張ろうと励まされます。',
        '私は、デジタルの力を借りて、クライアント企業とともに、そのような普通の人びとが、日々努力する中で、ふと幸せを感じられる瞬間をたくさんつくりたいと思っています。',
      ],
    },
    {
      heading: '自由、共創、そして友情',
      body: [
        '情報革命、デジタル革命がおきる今こそ、働き手は自由になるべきです。自由な思考の中で、創意工夫を繰り返し、より良いサービスを生み出すべきです。ただ、自由に思考することには、責任が伴います。ビジネスである以上、数値成果は追い求めなければなりません。「創造する楽しみ」と「成果を出す苦しみ」、その合間で試行錯誤し、その苦労を分かつことで友情が生まれます。',
        'NODEは、その思いを共有する人たちのオープンなコミュニティです。事業会社の方、パートナー企業の方、副業の方、企業顧問など、多様な人びとが集まっています。そして、時にぶつかりながらも、同じような仲間がいることに、ほっとできる場でありたい、そして明日からまた頑張ろうと思える場でありたい。そして、このコミュニティから、さまざまな共創のネットワークが生まれ、さらなる友情やサービスを育んでいく土壌になれたらと願っております。',
      ],
    },
  ],
}

export const aboutProfile: { term: string; desc: string[] }[] = [
  { term: '社名', desc: ['株式会社ＮＯＤＥ'] },
  { term: '設立', desc: ['2019年4月15日'] },
  { term: '代表者', desc: ['代表取締役 金 均（こん ひとし）'] },
  { term: '従業員数', desc: ['35名 ※2022年3月現在（インターン・アルバイト含む）'] },
  { term: '所在地', desc: ['〒141-0031 東京都品川区西五反田2-11-17 HI五反田ビル2階'] },
  {
    term: '顧問・客員',
    desc: [
      '相澤 利彦｜TSUNAGU・パートナーズ代表取締役 元am/pmジャパン代表取締役社長、元ダイエーCIO',
      '竹内 崇也｜Q-inks代表取締役 元カカクコム 上席執行役員 食べログビジネス本部 本部長 兼 食べログメディア本部 本部長 元デジタルガレージ 上級執行役員 戦略担当 グループCEO室長',
      '八木 克全｜電通コンサルティング 代表取締役 社長執行役員',
      '岸 和良｜住友生命保険相互会社 デジタル共創オフィサー 豆蔵 デジタル担当顧問 経済産業新報社 顧問 ネクストエデュケーションシンク 最高デジタル担当顧問',
      '三島 邦彦｜株式会社Suiing 代表取締役 元電通グループ グロースオフィサー 第9ビジネスプロデュース局長',
    ],
  },
  {
    term: 'パートナー企業・連携団体',
    desc: [
      '電通デジタル／電通コンサルティング／アンダーワークス／Neophilia／Success-Lab／行動原理マーケティング／リテールAI研究会／ルグラン／ギックス／Q-inks／UNCOVER TRUTH／マルスコンサルティング／LIFE DESIGNING／hoppin／BELLOWL／Funday 他',
    ],
  },
]

export const companyProfile = [
  { term: '社名', desc: '株式会社ＮＯＤＥ' },
  { term: '設立', desc: '2019年4月15日' },
  { term: '代表者', desc: '代表取締役 金 均（こん ひとし）' },
  {
    term: '役員',
    desc: '取締役COO 下浦 敦史／取締役 コンサルティング事業担当 合田 未怜／社外取締役 佃 慎一郎',
  },
  {
    term: '事業内容',
    desc: '共感価値経営の実現に向けた経営・事業変革の支援（変革構想、顧客・社員の深い理解、体験と事業の設計、実証実験、人材・組織の自走化支援）',
  },
  { term: '従業員数', desc: '35名 ※2022年3月現在（インターン・アルバイト含む）' },
  { term: '所在地', desc: '〒141-0031 東京都品川区西五反田2-11-17 HI五反田ビル2階' },
]
