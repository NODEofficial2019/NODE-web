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
    desc: '経営が大切にしたい存在意義を、社員一人ひとりが「自分の仕事の意味」として受け取れる言葉と仕組みにする。すべての起点です。',
  },
  {
    title: '社員の熱量',
    short: 'Employee',
    desc: '思いに共感した社員が、やりがいと誇りを持って働く。社員こそが、共感が広がっていく最初の熱源になります。',
  },
  {
    title: '顧客・取引先の共感',
    short: 'Customer',
    desc: '商品やサービスとともに思いが伝わり、お客さまや取引先が「この会社を応援したい」と感じる。その感謝が、また社員に返ってきます。',
  },
  {
    title: '事業成果と再投資',
    short: 'Value',
    desc: '共感は継続利用・推奨・取引の拡大として収益に返ってくる。その成果を人と関係づくりに再投資し、次の循環を強くします。',
  },
]

export const domains = [
  {
    id: 1,
    title: '顧客と社員の「心」を知る',
    desc: 'アンケートや行動データでは見えない、言葉にならない心の動きまで捉え、経営判断の確かな起点をつくります。',
  },
  {
    id: 2,
    title: '共感が収益になる事業・体験の設計',
    desc: 'パーパスを商品・サービス・接客の体験に落とし込み、社会への価値と事業の成果が同時に生まれる形を設計します。',
  },
  {
    id: 3,
    title: '経営指標の再構成',
    desc: '売上・利益に加え、顧客価値と従業員価値を測れる指標を整え、共感への投資を経営として説明できる状態にします。',
  },
  {
    id: 4,
    title: '社員の熱量を育て、現場を自走させる',
    desc: '社員のやりがいがお客さまへの価値に響き合う仕組みをつくり、自分たちで改善を回し続ける組織と人を育てます。',
  },
]

export const blockages = [
  { text: 'AIで効率化は進んだが、競合との差が見えにくくなった', domains: [1, 2] },
  { text: 'パーパスを掲げたが、事業の数字につながっていない', domains: [2, 3] },
  { text: '顧客が本当に何に心を動かされているか、データからは見えない', domains: [1] },
  { text: '社会価値への投資を、取締役会や株主に説明しきれない', domains: [3] },
  { text: '変革の施策が単発で終わり、現場に根づかない', domains: [4] },
  { text: '社員の熱量が下がり、お客さまへの価値提供に影響している', domains: [4, 2] },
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
  { id: 'self', label: '自走', en: 'Self-run' },
]

export const processPhases = [
  {
    stage: 'vision',
    title: '経営課題と「心」の現状把握',
    node: '経営層・社員・お客さまの声を聞き、共感が生まれている所と止まっている所を可視化',
    client: '経営と現場が、同じ事実をもとに課題を語れている',
    lead: 80,
  },
  {
    stage: 'vision',
    title: '変革構想・方針立案',
    node: 'パーパスから収益までの道筋と、3つの価値で何を測るかを描く',
    client: '目指す姿と成果の測り方に、経営と現場が合意している',
    lead: 70,
  },
  {
    stage: 'proof',
    title: 'プロトタイピング',
    node: '新しい体験や業務を小さく試作し、お客さまと社員の反応で磨き込む',
    client: '仮説を自分たちで立て、反応から学ぶ進め方を体感している',
    lead: 55,
  },
  {
    stage: 'proof',
    title: '実証実験',
    node: '実際の商用環境で施策を動かし、事業成果として効果を証明',
    client: '本格投資の判断を、成果の裏づけをもって行えている',
    lead: 40,
  },
  {
    stage: 'self',
    title: '本格展開・自走化',
    node: '改善サイクルの業務設計と、実践を通じた人材育成（OJT）で展開を支援',
    client: '3つの価値を見ながら、自分たちで改善を回し続けている',
    lead: 20,
  },
]

export const caseTags = ['共感価値経営', 'ウェルビーイング', 'CX×EX循環', '顧客・社員理解', '経営指標', '自走支援']

export const cases = [
  {
    id: 'sumitomo',
    client: '住友生命保険相互会社',
    title: 'リスク管理から健康増進へ。「保険サービス」の価値を展開する挑戦',
    image: '/images/4498_image.jpeg',
    tags: ['ウェルビーイング', 'CX×EX循環', '顧客・社員理解'],
    result: 'NPS +31pt / 相談意向 37% → 76%',
    background:
      'ウェルビーイングを経営の中心に据える住友生命様。健康増進型保険「Vitality」の価値を、お客さまとの長期的な信頼関係と事業成果の両方につなげたい。一方で、営業成果との折り合いや技術先行の施策など、多くの壁があった。',
    approach:
      '1,400名のモニター顧客を対象にカスタマーサクセスの実証実験を実施。「顧客を察し、人として寄り添う」接点を試作し、反応を見ながら磨き込んだ。',
    outcome:
      'NPS +31pt、相談意向 37% → 76% を実現。成果をもとにデジタル横断組織が結成され、全社的な取り組みへと広がった。',
    learning: 'デジタル施策より先に「人としての信頼づくり」が関係を強くする、という学びを社内で共有できた。',
  },
  {
    id: 'tokucha',
    client: 'サントリー（特茶）',
    title: '特茶ブランドにおける共感起点の顧客体験づくり',
    image: '/images/2516_image.jpeg',
    tags: ['共感価値経営', 'ウェルビーイング', '自走支援'],
    result: '',
    background: '特茶ブランドにおいて、生活者の共感を起点とした顧客体験づくりに取り組んだ事例です。',
    approach: '',
    outcome: '',
    learning: '',
  },
  {
    id: 'tokyu',
    client: '東急リゾーツ＆ステイ株式会社',
    title: '東急ハーヴェストクラブは顧客満足を超え、感動体験の提供へ',
    image: '/images/6137_image.jpeg',
    tags: ['CX×EX循環', '経営指標', '自走支援'],
    result: '日本全国でもっとも会員CXの高いクラブへ',
    background:
      '会員制リゾートとして高い満足度を得ながらも、「満足」の先にある感動体験と、それを支えるスタッフの熱量をどう高めるかが課題だった。',
    approach:
      '会員とスタッフ双方の声を起点に、感動体験の型を言語化。現場スタッフとともにPDCAを回し、体験とやりがいが響き合う仕組みをつくった。',
    outcome: '会員NPSとスタッフのやりがい実感の両面で変化を確認。',
    learning: 'CXの質は、スタッフが自分の仕事に誇りを持てるかどうかと強く結びついている。',
  },
  {
    id: 'dozo',
    client: 'dōzo',
    title: 'dōzo における共感価値の事業づくり',
    image: '/images/6821_image.jpeg',
    tags: ['共感価値経営', '顧客・社員理解'],
    result: '',
    background: 'dōzo において、共感価値を軸にした事業づくりに取り組んだ事例です。',
    approach: '',
    outcome: '',
    learning: '',
  },
  {
    id: 'jt',
    client: '日本たばこ産業株式会社',
    title: 'マーケティング・インテリジェンスチームを創生し、変革の架け橋へ',
    image: '/images/2514_image.jpeg',
    tags: ['経営指標', '自走支援'],
    result: '変革を担う横断チームの立ち上げ',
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
    tags: ['共感価値経営', '顧客・社員理解'],
    result: 'アイスタイルデータコンサルティング株式会社を共同設立',
    background: '購買・クチコミ・感性のデータを、ブランドと生活者の共創につなげたい。',
    approach: '両社の強みを持ち寄り、共同で新会社を設立。データから「兆し」をつかむ共創マーケティングを推進。',
    outcome: '',
    learning: '',
  },
]

export const jasonReport = {
  label: 'Jason Report',
  title: '生活者の「心の動き」から読む、次の市場の兆し',
  question: '人はいま、何に心を動かされ、何にお金と時間を使いたいと思っているのか？',
  summary:
    'ウェルビーイング調査や感性の分析など、NODE独自の研究から、時代の変化と生活者の本音を読み解くレポートです。「次の一手」を考える経営・事業の議論の材料としてお使いください。',
  findings: [] as string[],
}

export const insights = [
  {
    theme: '共感と市場の潮流',
    title: '“Co-Marketing”という新しい打ち手 ― 単体CXの限界を超える',
    date: '2026.02.05',
    image: '/images/326_thumbnail.png',
  },
  {
    theme: '心の動きの研究',
    title: '熱を生む国の“お店”から考える、これからの買い物体験 ― 韓国視察現地レポート',
    date: '2026.01.09',
    image: '/images/328_thumbnail.jpeg',
  },
  {
    theme: '共感と経済価値',
    title: 'サステナビリティをどうマネタイズするのか ― 金 均 × 菱木信介',
    date: '2024.05.07',
    image: '/images/327_thumbnail.jpeg',
  },
  {
    theme: '心の動きの研究',
    title: 'AI時代に効果的なUX設計の3ステップ ― ユーザニーズを外さない秘訣',
    date: '2024.06.27',
    image: '/images/331_thumbnail.jpeg',
  },
]

export const communityGroups = [
  {
    id: 'advisors',
    title: '顧問・客員／経営陣',
    desc: '企業経営の最前線を歩んできた経営者・実務家が、変革の方向性と覚悟をともに描きます。',
    members: [
      { name: '金 均', role: 'NODE 代表取締役' },
      { name: '下浦 敦史', role: 'NODE 取締役COO' },
      { name: '佃 慎一郎', role: 'NODE 社外取締役／STARTO ENTERTAINMENT 取締役COO（元アットコスメストア初代社長、元PPIH 執行役員/CDO）' },
      { name: '相澤 利彦', role: '顧問・イノベーションプロデューサー／TSUNAGU・パートナーズ 代表取締役（元am/pmジャパン 代表取締役社長、元ダイエーCIO）' },
      { name: '竹内 崇也', role: 'エグゼクティブディレクター／Q-inks 代表取締役（元デジタルガレージ 上級執行役員、元カカクコム 上席執行役員）' },
      { name: '八木 克全', role: '客員ディレクター／電通コンサルティング 代表取締役 社長執行役員' },
      { name: '岸 和良', role: '客員ディレクター／住友生命保険 デジタル共創オフィサー' },
      { name: '三島 邦彦', role: '客員／Suiing 代表取締役（元電通グループ グロースオフィサー）' },
    ],
  },
  {
    id: 'partners',
    title: '共同設立会社・パートナー',
    desc: '1社では生み出せない価値を、強みを持ち寄ってともにつくる共創パートナーです。',
    members: [
      { name: 'アイスタイルデータコンサルティング', role: '共同設立会社' },
      { name: '電通コンサルティング', role: 'パートナー' },
      { name: 'アンダーワークス', role: 'パートナー' },
      { name: 'Success-lab', role: 'パートナー' },
      { name: 'リテールAI研究会', role: '連携団体' },
    ],
  },
  {
    id: 'consultants',
    title: 'NODEコンサルタント',
    desc: '経営と現場の間に立ち、クライアントの社員とともに汗をかきながら、変革を成果まで運ぶメンバーです。',
    members: [
      { name: '合田 未怜', role: '取締役 コンサルティング事業担当' },
      { name: '豊永 泰士', role: 'シニアディレクター' },
      { name: '山内 健太郎', role: 'ディレクター' },
      { name: '伊藤 英里', role: 'マネージャー' },
      { name: '井上 晃徳', role: 'マネージャー' },
    ],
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
