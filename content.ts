export const mainNav = [
  { label: 'Purpose', sub: '共感価値経済圏について', href: '/purpose' },
  { label: 'Approach', sub: '共感と成果をCXで繋ぐ', href: '/approach' },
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
  { step: 'STEP 1', verb: '共感する', desc: 'パーパスと世界観に触れる', href: '/purpose', label: 'Purpose' },
  { step: 'STEP 2', verb: '理解する', desc: '共感を成果に変える方法を知る', href: '/approach', label: 'Approach' },
  { step: 'STEP 3', verb: '確信する', desc: '成果で証明された事例を見る', href: '/lab', label: 'Lab' },
  { step: 'STEP 4', verb: '関わる', desc: 'ともにゆく仲間を知る', href: '/community', label: 'Community' },
]

export const cycleSteps = [
  {
    title: '理念・思い',
    short: 'Purpose',
    desc: '企業が大切にしたい思いや存在意義を、社員と顧客に届く言葉と体験に翻訳する起点。',
  },
  {
    title: '社員・顧客の共感',
    short: 'Empathy',
    desc: '思いに触れた社員がやりがいを感じ、その熱量が顧客体験を通じて顧客の共感・感謝につながる。',
  },
  {
    title: '体験・収益',
    short: 'Value',
    desc: '共感に支えられた体験が、継続利用・推奨・LTVとなり、経済的な成果として返ってくる。',
  },
  {
    title: '人への再投資',
    short: 'Reinvest',
    desc: '生まれた成果を、社員の成長や顧客との関係づくりへ再投資し、次の共感を生む循環をつくる。',
  },
]

export const domains = [
  {
    id: 1,
    title: 'ユーザリサーチ',
    desc: '生活者の行動の裏にある感情や価値観まで掘り下げ、共感の源泉を見つけます。',
  },
  {
    id: 2,
    title: '共感と成果を両立するCX設計',
    desc: '理念を顧客体験に落とし込み、共感と収益が同時に生まれる体験を設計します。',
  },
  {
    id: 3,
    title: '経営指標の再構成',
    desc: '短期の数字と共感・ウェルビーイングを両立して測れるKPI体系を設計します。',
  },
  {
    id: 4,
    title: '継続的PDCA伴走と社員の熱量（EX）の活性化',
    desc: '現場とともに改善を回し続け、社員のやりがいが顧客体験に響き合う状態をつくります。',
  },
]

export const blockages = [
  { text: '顧客が本当に何に心を動かされているか分からない', domains: [1, 2] },
  { text: 'パーパスはあるが、顧客体験に落ちていない', domains: [2] },
  { text: '共感や満足度が、収益とどう結びつくか説明できない', domains: [3] },
  { text: '短期KPIに追われ、中長期の取り組みが評価されない', domains: [3, 4] },
  { text: '施策が単発で終わり、現場に定着しない', domains: [4] },
  { text: '社員の熱量が下がり、CXの質に影響している', domains: [4, 2] },
]

export const kpiValues = [
  {
    id: 'economic',
    title: '経済価値',
    metrics: ['売上', '利益', 'ROI', 'CSV'],
    question: '共感は、事業の成果として返ってきているか？',
    sample: 72,
  },
  {
    id: 'customer',
    title: '顧客価値',
    metrics: ['NPS', 'ウェルビーイング貢献度'],
    question: '顧客は、この体験を誰かに勧めたいと思っているか？',
    sample: 64,
  },
  {
    id: 'employee',
    title: '従業員価値',
    metrics: ['eNPS', 'やりがい実感'],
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
    title: '現状把握・ユーザリサーチ',
    node: '顧客・社員のリアルな声を集め、共感の源泉と詰まりを可視化',
    client: '「何が起きているか」を、データと生の声で共有できている',
    lead: 80,
  },
  {
    stage: 'vision',
    title: '方針立案・構想',
    node: '理念から収益までの循環と、3つの価値のKPIを描く',
    client: '目指す姿と測り方に、経営と現場が合意している',
    lead: 70,
  },
  {
    stage: 'proof',
    title: 'プロトタイピング検証',
    node: '小さな体験・業務を試作し、生活者の反応で検証',
    client: '仮説を自分たちで立て、反応から学ぶ型を体験している',
    lead: 55,
  },
  {
    stage: 'proof',
    title: '実装・浸透',
    node: '成果の出た施策を現場に実装し、インナーブランディングで浸透',
    client: '現場が「自分ごと」として施策を運用し始めている',
    lead: 40,
  },
  {
    stage: 'self',
    title: '自走化・継続PDCA',
    node: '必要な場面に絞って伴走し、改善サイクルの定着を支援',
    client: 'NPS / eNPS を見ながら、自分たちで改善を回し続けている',
    lead: 20,
  },
]

export const caseTags = ['共感価値経営', 'ウェルビーイング', 'CX×EX循環', 'ユーザリサーチ', '経営指標', 'PDCA伴走']

export const cases = [
  {
    id: 'sumitomo',
    client: '住友生命保険相互会社',
    title: 'リスク管理から健康増進へ。「保険サービス」の価値を展開する挑戦',
    image: '/images/4498_image.jpeg',
    tags: ['ウェルビーイング', 'CX×EX循環', 'ユーザリサーチ'],
    result: 'NPS +31pt / 相談意向 37% → 76%',
    background:
      '健康増進型保険「Vitality」の価値を、顧客との長期的な信頼関係につなげたい。一方で、営業成果との折り合いや技術先行の施策など、多くの壁があった。',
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
    tags: ['共感価値経営', 'ウェルビーイング', 'PDCA伴走'],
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
    tags: ['CX×EX循環', '経営指標', 'PDCA伴走'],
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
    tags: ['共感価値経営', 'ユーザリサーチ'],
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
    tags: ['経営指標', 'PDCA伴走'],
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
    tags: ['共感価値経営', 'ユーザリサーチ'],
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
    '独自の調査・分析から、時代の変化や生活者・市場のリアルなインサイトを独自の切り口で捉えるレポートです。',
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
    desc: '経営と現場の両方を知る熱源として、変革の方向性をともに描きます。',
    members: [
      { name: '金 均', role: 'NODE 代表取締役' },
      { name: '相澤 利彦', role: '顧問・イノベーションプロデューサー／元am/pmジャパン 代表取締役社長' },
      { name: '竹内 崇也', role: 'エグゼクティブディレクター／Q-inks 代表取締役' },
      { name: '八木 克全', role: '客員ディレクター／電通コンサルティング 代表取締役 社長執行役員' },
      { name: '岸 和良', role: '客員ディレクター／住友生命保険 デジタル共創オフィサー' },
    ],
  },
  {
    id: 'partners',
    title: '共同設立会社・パートナー',
    desc: '強みを持ち寄り、共感価値経済圏をともに広げる共創パートナーです。',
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
    desc: '現場に入り込み、クライアントとともに汗をかく火種となるメンバーです。',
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

export const companyProfile = [
  { term: '社名', desc: '株式会社ＮＯＤＥ' },
  { term: '設立', desc: '2019年4月15日' },
  { term: '代表者', desc: '代表取締役 金 均（こん ひとし）' },
  { term: '従業員数', desc: '35名 ※2022年3月現在（インターン・アルバイト含む）' },
  { term: '所在地', desc: '〒141-0031 東京都品川区西五反田2-11-17 HI五反田ビル2階' },
]
