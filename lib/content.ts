export const mainNav = [
  { label: 'Purpose', sub: '共感価値経済圏について', href: '/purpose' },
  { label: 'Approach', sub: 'パーパスを事業成果へ', href: '/approach' },
  { label: 'Lab', sub: 'Insights / Cases', href: '/lab' },
  { label: 'Community', sub: 'ともにゆく仲間', href: '/community' },
]

export const subNav = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const heroSlides = [
  {
    src: '/images/3013_image3_pc.png',
    alt: 'Interview アイスタイル×NODE 押野卓也氏 データの海から「兆し」をつかむ楽しさを',
  },
  { src: '/images/3013_image1_pc.png', alt: 'NODE 特集バナー' },
  { src: '/images/3013_image2_pc.jpeg', alt: 'NODE 特集バナー' },
]

export const pathSteps = [
  { step: 'STEP 1', verb: '共感する', desc: 'NODEが信じる、これからの経営のあり方', href: '/purpose', label: 'Purpose' },
  { step: 'STEP 2', verb: '理解する', desc: 'パーパスを事業成果に変える進め方', href: '/approach', label: 'Approach' },
  { step: 'STEP 3', verb: '確信する', desc: '経営の現場で成果を出した変革の実例', href: '/lab', label: 'Lab' },
  { step: 'STEP 4', verb: '関わる', desc: '組織を超えて、ともに挑む仲間たち', href: '/community', label: 'Community' },
]

export const cycleSteps = [
  {
    title: 'パーパス・思い',
    short: 'Purpose',
    desc: '「誰かを幸せにしたい」という、企業とそこで働く人の思い。社会にとっての価値は、すべてここから生まれます。',
  },
  {
    title: '社員の熱量',
    short: 'Employee',
    desc: '思いに共感した人が、誇りとやりがいを持って働く。AIの時代にも、価値を生む最初の源泉は人です。',
  },
  {
    title: '顧客・取引先の共感',
    short: 'Customer',
    desc: '思いが体験を通じて伝わり、お客さまや取引先の心を動かす。そこで生まれた感謝が、また働く人の喜びになります。',
  },
  {
    title: '事業成果と再投資',
    short: 'Value',
    desc: '共感は事業の成果となって返り、再び人と社会へ投じられる。企業の成長と社会の豊かさが、ひとつの循環になります。',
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
    desc: '健康、心の豊かさ、生きがい。人の幸せそのものを、事業の価値に変えていく領域です。',
    tag: 'ウェルビーイング',
  },
  {
    id: 'cocreation',
    label: '共創・越境コミュニティ',
    desc: '企業・業界・組織の枠を越え、思いを共有する仲間とともに価値をつくる領域です。',
    tag: '共創・越境コミュニティ',
  },
] as const

export type ThemeId = (typeof focusThemes)[number]['id']

export const serviceMatrix: Record<number, Record<ThemeId, { text: string; caseIds: string[] }>> = {
  1: {
    wellbeing: {
      text: 'ウェルビーイング調査や深層インタビューで、生活者の「幸せの実感」を捉え、新しい事業機会を見つける',
      caseIds: ['sumitomo'],
    },
    cocreation: {
      text: '複数企業の購買・クチコミ・感性のデータを掛け合わせ、市場の兆しを共同で読み解く',
      caseIds: ['istyle'],
    },
  },
  2: {
    wellbeing: {
      text: '健康増進や心の豊かさを、続けたくなる体験と、事業として成り立つ収益モデルとして設計する',
      caseIds: ['sumitomo', 'tokyu'],
    },
    cocreation: {
      text: '思いの近い企業どうしが顧客体験とデータを持ち寄り、1社では届けられない価値をつくる（コマーケティング）',
      caseIds: ['istyle'],
    },
  },
  3: {
    wellbeing: {
      text: 'お客さまと社員のウェルビーイング実感を、売上・利益と並べて測れる経営指標に落とし込む',
      caseIds: ['tokyu'],
    },
    cocreation: {
      text: '共創先との協業の成果を共通のものさしで測り、継続投資の判断につなげる',
      caseIds: ['jt'],
    },
  },
  4: {
    wellbeing: {
      text: '社員の働きがいとお客さまの感動体験が響き合う現場を、改善サイクルの中で育てる',
      caseIds: ['tokyu'],
    },
    cocreation: {
      text: '部門や企業を越えた横断チームを立ち上げ、自分たちで回せるようになるまで伴走する',
      caseIds: ['jt', 'istyle'],
    },
  },
}

export const stakeholderLayers = [
  { id: 'executive', label: '経営層', sub: '社長・取締役・経営企画' },
  { id: 'business', label: '事業部長', sub: '事業責任者・マーケティング責任者' },
  { id: 'people', label: '人事・ブランド部門', sub: '人事・広報・インナーブランディング' },
] as const

export type KpiValueId = 'economic' | 'customer' | 'employee'

export const stakeholderIssues: {
  layer: (typeof stakeholderLayers)[number]['id']
  issue: string
  domains: number[]
  kpis: { value: KpiValueId; metric: string }[]
  effect: string
  caseId?: string
}[] = [
  {
    layer: 'executive',
    issue: '共感や満足度といった感覚的な指標が、どう収益や客観的なKPIに結びつくのかわからない',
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
    layer: 'executive',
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
    layer: 'executive',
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
    layer: 'business',
    issue: '顧客が本当に何に心を動かされているのか、データからは見えない',
    domains: [1],
    kpis: [{ value: 'customer', metric: 'ウェルビーイング実感' }],
    effect:
      '定量データに加え、深層インタビューや感性の分析で「なぜ選ばれるのか」を言語化し、打つべき施策を明確にします。',
    caseId: 'sumitomo',
  },
  {
    layer: 'business',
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
    layer: 'business',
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
    layer: 'people',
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
    layer: 'people',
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
  lead: number
  topics?: string[]
  trial?: string
}[] = [
  {
    stage: 'vision',
    title: '方針立案ディスカッション',
    node: '発注やRFPを前提にせず、経営・事業の悩みをそのまま伺い、問いを立てながら議論すべき論点を整理',
    client: '何から変革に着手すべきか、経営としての論点がそろっている',
    lead: 90,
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
    lead: 80,
    trial: '2週間クイック顧客理解調査',
  },
  {
    stage: 'vision',
    title: '変革構想・KPI設計',
    node: 'パーパスから収益までの道筋と、3つの価値で何を測るかを描く',
    client: '目指す姿と成果の測り方に、経営と現場が合意している',
    lead: 70,
  },
  {
    stage: 'proof',
    title: 'プロトタイピング',
    node: '新しい体験や業務を、AIも使ってすばやく試作し、お客さまと社員の反応で磨き込む',
    client: '仮説を自分たちで立て、反応から学ぶ進め方を体感している',
    lead: 55,
    trial: '3週間クイックプロトタイプ開発＆検証',
  },
  {
    stage: 'proof',
    title: '実証実験',
    node: '実際の商用環境で施策を動かし、事業成果として効果を証明',
    client: '本格投資の判断を、成果の裏づけをもって行えている',
    lead: 40,
  },
  {
    stage: 'implement',
    title: '本格展開・実装',
    node: '成果の出た施策を事業と組織に実装し、パーパス浸透（インナーブランディング）とあわせて現場に根づかせる',
    client: '現場が「自分ごと」として施策を運用し始めている',
    lead: 30,
  },
  {
    stage: 'implement',
    title: '自走化・継続改善',
    node: '改善サイクルの業務設計と、実践を通じた人材育成（PBL・OJT）で、自分たちで回せる状態をつくる',
    client: '3つの価値を見ながら、自分たちで改善を回し続けている',
    lead: 15,
    trial: '4週間クイックPBL（課題解決型の研修）',
  },
]

export type CaseItem = {
  id: string
  client: string
  title: string
  image: string
  themes: ThemeId[]
  domains: number[]
  summary: string
  outcomes: { economic: string; social: string }
  background: string
  approach: string
  outcome: string
  learning: string
}

export const cases: CaseItem[] = [
  {
    id: 'sumitomo',
    client: '住友生命保険相互会社',
    title: 'リスク管理から健康増進へ。「保険サービス」の価値を展開する挑戦',
    image: '/images/4498_image.jpeg',
    themes: ['wellbeing'],
    domains: [1, 2],
    summary:
      '健康増進型保険「Vitality」で、デジタル施策より先に「人としての信頼づくり」を起点にしたカスタマーサクセスを、1,400名のモニター顧客と実証。',
    outcomes: {
      economic: '相談意向 37% → 76%。営業成果につながる顧客接点を拡大',
      social: 'NPS +31pt。お客さまの健康増進に、人として寄り添う関係を実現',
    },
    background:
      'ウェルビーイングを経営の中心に据える住友生命様。健康増進型保険「Vitality」の価値を、お客さまとの長期的な信頼関係と事業成果の両方につなげたい。一方で、営業成果との折り合いや技術先行の施策など、多くの壁があった。',
    approach:
      '1,400名のモニター顧客を対象にカスタマーサクセスの実証実験を実施。「顧客を察し、人として寄り添う」接点を試作し、反応を見ながら磨き込んだ。',
    outcome:
      'NPS +31pt、相談意向 37% → 76% を実現。成果をもとにデジタル横断組織が結成され、全社的な取り組みへと広がった。',
    learning: 'デジタル施策より先に「人としての信頼づくり」が関係を強くする、という学びを社内で共有できた。',
  },
  {
    id: 'tokyu',
    client: '東急リゾーツ＆ステイ株式会社',
    title: '東急ハーヴェストクラブは顧客満足を超え、感動体験の提供へ',
    image: '/images/6137_image.jpeg',
    themes: ['wellbeing'],
    domains: [2, 3, 4],
    summary:
      '会員とスタッフ双方の声から「感動体験の型」を言語化。現場とともに改善を回し、体験の質とスタッフのやりがいが響き合う仕組みをつくった。',
    outcomes: {
      economic: '日本全国でもっとも会員CXの高いクラブへ。継続・推奨の基盤を強化',
      social: 'スタッフのやりがい実感が高まり、会員の感動体験を生む現場に',
    },
    background:
      '会員制リゾートとして高い満足度を得ながらも、「満足」の先にある感動体験と、それを支えるスタッフの熱量をどう高めるかが課題だった。',
    approach:
      '会員とスタッフ双方の声を起点に、感動体験の型を言語化。現場スタッフとともにPDCAを回し、体験とやりがいが響き合う仕組みをつくった。',
    outcome: '会員NPSとスタッフのやりがい実感の両面で変化を確認。',
    learning: 'CXの質は、スタッフが自分の仕事に誇りを持てるかどうかと強く結びついている。',
  },
  {
    id: 'jt',
    client: '日本たばこ産業株式会社',
    title: 'マーケティング・インテリジェンスチームを創生し、変革の架け橋へ',
    image: '/images/2514_image.jpeg',
    themes: ['cocreation'],
    domains: [3, 4],
    summary:
      'データと顧客理解にもとづいて意思決定できる組織へ。部門を越えたマーケティング・インテリジェンスチームの役割と運用の型を、社内のキーパーソンとともに設計。',
    outcomes: {
      economic: 'データと顧客理解にもとづく、事業の意思決定の仕組みを確立',
      social: '部門を越えた横断チームが自走し、事業部と経営をつなぐ存在に',
    },
    background: '市場の変化に対応し、データと顧客理解をもとに意思決定できる組織が求められていた。',
    approach: '社内のキーパーソンとともに、マーケティング・インテリジェンスチームの役割と運用の型を設計した。',
    outcome: 'チームが自走し、事業部と経営をつなぐ役割を担うようになった。',
    learning: '',
  },
  {
    id: 'istyle',
    client: 'アイスタイル×NODE',
    title: '新会社設立で実現する「共創マーケティング」の可能性',
    image: '/images/2515_image.jpeg',
    themes: ['cocreation'],
    domains: [1, 2, 4],
    summary:
      '購買・クチコミ・感性のデータを、ブランドと生活者の共創につなげるため、両社の強みを持ち寄って新会社を共同設立。データから「兆し」をつかむ共創マーケティングを推進。',
    outcomes: {
      economic: 'アイスタイルデータコンサルティング株式会社を共同設立し、新たな事業を創出',
      social: '生活者の声と感性を、ブランドとの共創に活かす企業横断の基盤を構築',
    },
    background: '購買・クチコミ・感性のデータを、ブランドと生活者の共創につなげたい。',
    approach: '両社の強みを持ち寄り、共同で新会社を設立。データから「兆し」をつかむ共創マーケティングを推進。',
    outcome: '',
    learning: '',
  },
]

export const insightThemes = ['共感価値経済圏', 'ウェルビーイング', '心の動きの研究', '共創・コマーケティング'] as const

export const insights: {
  kind: string
  theme: (typeof insightThemes)[number]
  title: string
  summary: string
  date?: string
  image: string
}[] = [
  {
    kind: '調査レポート',
    theme: '心の動きの研究',
    title: '生活者の「心の動き」から読む、次の市場の兆し',
    summary:
      '人はいま、何に心を動かされ、何にお金と時間を使いたいのか。独自の調査・分析から、時代の変化と生活者の本音を読み解き、経営・事業の「次の一手」を考える材料にします。',
    image: '/images/banner-insights.jpeg',
  },
  {
    kind: 'コラム',
    theme: '共創・コマーケティング',
    title: '“Co-Marketing”という新しい打ち手 ― 単体CXの限界を超える',
    summary: '1社だけの顧客体験改善には限界がある。思いの近い企業どうしが体験を持ち寄る、共感価値経済圏の広げ方を考えます。',
    date: '2026.02.05',
    image: '/images/326_thumbnail.png',
  },
  {
    kind: '視察レポート',
    theme: '心の動きの研究',
    title: '熱を生む国の“お店”から考える、これからの買い物体験 ― 韓国視察現地レポート',
    summary: '人が集まり、熱が生まれる売り場には何があるのか。現地の店舗から、共感が購買につながる体験の条件を探ります。',
    date: '2026.01.09',
    image: '/images/328_thumbnail.jpeg',
  },
  {
    kind: 'コラム',
    theme: '心の動きの研究',
    title: 'AI時代に効果的なUX設計の3ステップ ― ユーザニーズを外さない秘訣',
    summary: '合理性がコモディティ化するAI時代に、言葉にならない顧客の本音をどう捉え、体験の設計に活かすか。',
    date: '2024.06.27',
    image: '/images/331_thumbnail.jpeg',
  },
  {
    kind: '対談',
    theme: '共感価値経済圏',
    title: 'サステナビリティをどうマネタイズするのか ― 金 均 × 菱木信介',
    summary: '社会価値と経済価値は、どうすれば両立できるのか。サステナビリティを事業の成果につなげる道筋を語り合います。',
    date: '2024.05.07',
    image: '/images/327_thumbnail.jpeg',
  },
]

export const wellbeingLab = {
  name: 'Well-being Lab',
  ja: 'ウェルビーイングラボ',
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

export type NodeMember = { name: string; role: string; photo?: string; quote?: string }

const m = (name: string, role: string, photo?: string, quote?: string): NodeMember => ({
  name,
  role,
  photo: photo ? `/images/members/${photo}` : undefined,
  quote,
})

export const membersSourceUrl = 'https://node-labo.com/members'

export const internCohorts = [
  { year: '2023', names: ['堀江 乃々夏', '鷲尾 早翔', '岩田 翔真', '上杉 凪沙', '藤井 佑樹'] },
  { year: '2022', names: ['一戸 玲華', '金 浚晤', '前田 佳瑚', '阿部 春葵', '木村 颯志', '苣野 響子'] },
  { year: '2021', names: ['石澤 雄大', '立山 采澄', '大江 有紀', '中嶋 勇人', '米川 諒'] },
  { year: '2020', names: ['川久保 朔太朗', '林 美雨', '相澤 孝彦', '河崎 眞理子', '佐野 花'] },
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
    title: 'NODEメンバー',
    short: 'メンバー',
    desc: '経営と現場の間に立ち、クライアントの社員とともに汗をかきながら、共感価値経営への変革を成果まで運びます。',
    members: [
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
    short: 'Well-being Lab',
    desc: '社会課題に向き合う起業家・実践者・研究者が集まるコミュニティの場です。ここで生まれる問いと知見が、NODEの支援の源泉になります。',
    members: [m('菱木 信介', 'WELL-Living LAB ディレクター')],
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

export const clientVoices = [
  {
    company: 'サントリーホールディングス',
    title: '執行役員　デジタル本部長・ＤＸ戦略 部長',
    name: '室元 隆志 様',
    body: 'NODEのさまざまな知見と経験を持った識者ネットワークをいつも重宝させてもらっています。解決の方向性と、具体的かつ高度なソリューションがセットになっているところが非常にありがたく、また、ソリューション部隊を固定的に抱えていないので、戦略の方向性だけでも相談できるところがユニークだと思います。',
  },
  {
    company: '住友生命保険相互会社',
    title: 'ブランドコミュニケーション部長',
    name: '山中 斉 様',
    body: 'ロジカルなソリューションを提案してくれるコンサルティング会社はたくさんありますが、直面する最大の悩みは、そのソリューションについてどのように社内の理解・共感を得て、いかに実行に移していくかです。NODEの最大の魅力は、そうした実行レベルまで共に考え、共に汗を流してくれるコミットメントの強さです。',
  },
  {
    company: '電通コンサルティング',
    title: '代表取締役 社長執行役員／NODE 客員ディレクター',
    name: '八木 克全 様',
    body: '顧客の気持ちや行動を動かす事を、事業会社の業務でどう受け止めるか、そしてその動きを、サービスモデル上のどのKPI数字で捕捉し、業務推進できる組織に変革するか。現実にビジネスを推進する上で必要となる領域全てにコミット頂いており、非常に頼もしく感じています。',
  },
  {
    company: 'アンダーワークス',
    title: '代表取締役',
    name: '田島 学 様',
    body: 'NODEの持つ幅広いビジネスネットワークと経営変革に対する強いコミットメントで、弊社の事業拡大へ多大に貢献をくださっています。特に、戦略・企画・構想だけでなく、泥臭い実行部分も一緒になって取り組んで頂けることが、新たな取組みを成功させていく上で最も価値につながっている部分だと強く思います。',
  },
]

export const newsTopicsUrl = 'https://node-labo.com/newsandtopics/'

export const newsTopics = [
  { date: '2026.09.14', title: '【登壇】9月18日（金）Brand Summit Autumn 2026 に当社 代表取締役 金が登壇します。' },
  { date: '2026.06.23', title: '大和・高知工科大学・NODEが産学連携で新ギフトサービス創出プロジェクトを推進　学生が市場分析からサービス企画、試作品開発まで挑戦' },
  { date: '2026.03.11', title: '【Agenda Note寄稿】ARC\'TERYX、YETIほか　エージェンティック・コマース時代のCXはNYの実店舗にどう実装されている？【米国現地レポート by NODE】' },
  { date: '2026.03.09', title: '【Agenda Note寄稿】エージェンティック・コマース時代のCX 〜 キーワードは「フライホイール型CX」「Authenticity」「店舗のブランド体験メディア化」【NRF2026レポート by NODE】' },
  { date: '2026.02.16', title: '【ワークス】Co-marketingはシーン開発へ　～“洋酒は難しい”をひっくり返す。 ドンキ×メーカーで仕掛ける共創マーケティング、を掲載' },
  { date: '2026.02.06', title: '【出展】 マーケティング・テクノロジーフェア 東京 2026にNODEが出展します' },
]
