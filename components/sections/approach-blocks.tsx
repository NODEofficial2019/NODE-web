import { ArrowRight } from 'lucide-react'
import { ContentBlock, MoreButton, SubHeading } from '@/components/site/ui-parts'
import { CycleDiagram } from '@/components/sections/cycle-diagram'

const backgrounds = [
  {
    title: '合理性のコモディティ化',
    body: 'AIの進化で、効率化や最適化は誰もが手に入れられるものになりました。「合理的に正しい経営」だけでは、もう差がつきません。',
  },
  {
    title: '働く意味・生きる意味の問い直し',
    body: '生産性が上がり、人が働く時間が減っていく。社員もお客さまも「何のために働き、何にお金と時間を使うのか」を問い直し始めています。',
  },
  {
    title: '社会価値と経済価値の両立',
    body: 'パーパスやサステナビリティを掲げても、事業成果への道筋が描けない。両立させる経営の形が、いま求められています。',
  },
]

const eras = [
  { era: 'これまで', focus: '資本・規模の経営', assets: '資本・工場・流通' },
  { era: 'いま', focus: '情報・合理の経営', assets: 'IT・データ・プラットフォーム' },
  { era: 'これから', focus: '共感・情熱の経営', assets: 'パーパス・人的資本・コミュニティ' },
]

export function PurposeContent() {
  return (
    <>
      <ContentBlock className="items-center text-center">
        <p className="text-2xl font-bold text-primary md:text-3xl">わが未知をゆく人と、ともにゆく</p>
        <p className="max-w-2xl text-sm leading-relaxed text-pretty">
          前例のない変革に挑む経営者や事業責任者の隣で、ともに考え、ともに汗をかき、成果が出るまで歩みを止めない。ともにゆく先は、共感価値経済圏です。
        </p>
      </ContentBlock>

      <div className="flex flex-col gap-6">
        <SubHeading>私たちが向き合う、根源的な問い</SubHeading>
        <p className="text-lg leading-relaxed font-bold text-balance md:text-xl">
          企業は、経済的な合理性だけを追い求める組織ではない。
          <br className="hidden md:block" />
          人々の幸せを広く生み出すための組織である。
        </p>
        <p className="leading-relaxed">
          では、AIが当たり前になり、物価も働き方も大きく変わるこの時代に、人々の幸せをつくる経営とはどのような経営なのか。NODEは、2019年の創業以来この問いに向き合い、その答えのひとつが「共感価値経営」だと考えています。
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <SubHeading>NODEが信じる、価値が循環する経営のかたち</SubHeading>
        <p className="leading-relaxed">
          人の思いが共感を生み、共感が事業の成果となり、その成果がまた人へと還っていく。私たちは、社会価値と経済価値はどちらかを選ぶものではなく、ひとつの循環として両立できると信じています。
        </p>
        <CycleDiagram />
      </div>

      <div className="flex flex-col gap-6">
        <SubHeading>なぜ今、共感が経営の要になるのか</SubHeading>
        <ol className="grid gap-4 md:grid-cols-3">
          {backgrounds.map((b, i) => (
            <li key={b.title} className="flex flex-col gap-2 bg-muted p-6">
              <span className="text-sm font-bold text-primary">{`背景 ${i + 1}`}</span>
              <h4 className="font-bold">{b.title}</h4>
              <p className="text-sm leading-relaxed">{b.body}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-3">
          <p className="text-sm font-bold">経営の焦点は、こう移り変わっています</p>
          <ol className="grid gap-px bg-border md:grid-cols-3">
            {eras.map((e, i) => (
              <li
                key={e.era}
                className={
                  i === eras.length - 1
                    ? 'flex flex-col gap-1 bg-primary p-5 text-primary-foreground'
                    : 'flex flex-col gap-1 bg-background p-5'
                }
              >
                <span className="text-xs font-bold opacity-80">{e.era}</span>
                <span className="text-lg font-bold">{e.focus}</span>
                <span className="text-sm leading-relaxed opacity-80">{`競争力の源泉：${e.assets}`}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="text-center text-lg leading-relaxed font-bold text-balance">
          お客さまにも社員にも、共感でつながるコミュニティをどれだけ育てられるか。それが、これからの成長戦略の中核になります。
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <SubHeading>NODEが存在する理由</SubHeading>
        <p className="text-lg leading-relaxed font-bold text-balance text-primary md:text-xl">
          人と人との意思をつなぎ、社会を変える
        </p>
        <p className="leading-loose">
          日本企業がパーパス経営の時代の扉を開け、新しい世代が「お金のため」だけでなく「人のため」に働くことを、当たり前の選択肢として持てる時代をつくる。それが、NODEが存在する理由です。
        </p>
        <p className="leading-loose">
          その道のりは決して平坦ではありません。けれど私たちにとってそれは、営利のための事業ではなく、存在意義そのものです。前例のない道に挑む人の隣で、小さな、しかし粘り強い一歩を踏み出し続けます。
        </p>
      </div>
    </>
  )
}

const ripples = [
  { who: '社員', role: '共感の熱源', body: 'パーパスに共感した社員が、自社の商品やサービスを自分の言葉で語る。' },
  { who: '家族・友人', role: 'BtoCの経路', body: '身近な人への推奨やコミュニティを通じて、商品とともに情熱が伝わる。' },
  { who: '取引先', role: 'BtoBの経路', body: '思いを理解した取引先が、商品とともに思いを届けるもう一人の担い手になる。' },
  { who: '社会全体', role: '共感価値経済圏', body: '共感でつながる人の輪が、継続購入・推奨・取引拡大として事業を支える。' },
]

const comparisons = [
  { axis: '主語', before: '会社（自社商品のシェアを拡大する）', after: 'お客さま・社員（ファンと仲間を増やす）' },
  { axis: '届けるもの', before: '商品・機能・価格の情報', after: '商品とともに、込めた思いと体験' },
  { axis: '顧客理解', before: 'アンケートで言語化されたニーズ', after: '本人も言葉にできない心の動きまで' },
  { axis: '担い手', before: '広告・販促・営業部門', after: '社員・お客さま・取引先の全員' },
  { axis: 'お客さまとの関係', before: '一回ごとの取引', after: '長く応援し合う関係（LTV）' },
  { axis: '成果の測り方', before: '売上・シェア', after: '経済価値 ＋ 顧客価値 ＋ 従業員価値' },
]

const keywords = [
  {
    term: '共感経路のデザイン',
    body: '商品が「届く」だけでなく、思いが「伝わる」道筋を設計すること。広告に頼らず、人から人へ価値が伝播する経路をつくり、マネジメントします。',
  },
  {
    term: '社員インフルエンサー',
    body: '自社を誇りに思う社員の推奨は、有名人の起用以上に人の心を動かすという調査結果もあります。社員の熱量そのものが、最も信頼される発信力になります。',
  },
  {
    term: 'CX×EXトータルエクスペリエンス',
    body: 'お客さまの体験（CX）と社員の体験（EX）を別々に改善するのではなく、連動させて設計すること。お客さまの喜びが社員の喜びとなり、次の良い体験を生みます。',
  },
  {
    term: '深奥ニーズ',
    body: '「顕在ニーズ」「潜在ニーズ」のさらに奥にある、問われても言葉にできない心の動き。ここを捉えることが、他社に真似されない価値の起点になります。',
  },
  {
    term: 'ファン化・コミュニティ化',
    body: '一度きりの購入者ではなく、継続して選び、周囲に勧めてくれるファンを育てること。NPS（推奨度）やLTV（顧客生涯価値）の向上として成果に表れます。',
  },
  {
    term: 'コマーケティング（企業間共創）',
    body: '思いの近い企業どうしが顧客体験を持ち寄り、1社では届けられない価値をつくること。単独のCX改善の限界を超え、共感の輪を企業の外へ広げます。',
  },
]

export function EmpathyEconomyContent() {
  return (
    <>
      <div className="flex flex-col gap-6">
        <SubHeading>共感が、事業の成果に変わる経済圏</SubHeading>
        <p className="leading-relaxed">
          共感価値経済圏とは、商品やサービスが「売れる」だけでなく、企業の思いに共感した人が買い続け、周囲に勧め、ともに価値を広げてくれる状態のことです。機能や価格では差がつきにくい時代に、共感でつながる人の輪そのものが、競合に真似されにくい成長の基盤になります。
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <SubHeading>従来のマーケティングと、何が違うのか</SubHeading>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">従来のマーケティングと共感価値経済圏の比較</caption>
            <thead>
              <tr className="border-b-2 border-primary">
                <th scope="col" className="w-32 py-3 pr-4 font-bold">
                  観点
                </th>
                <th scope="col" className="py-3 pr-4 font-bold text-muted-foreground">
                  従来のマーケティング
                </th>
                <th scope="col" className="py-3 font-bold text-primary">
                  共感価値経済圏
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((c) => (
                <tr key={c.axis} className="border-b">
                  <th scope="row" className="py-4 pr-4 font-bold">
                    {c.axis}
                  </th>
                  <td className="py-4 pr-4 leading-relaxed text-muted-foreground">{c.before}</td>
                  <td className="py-4 leading-relaxed font-bold">{c.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <SubHeading>共感が広がる仕組み ― 社員を起点にした2つの経路</SubHeading>
        <p className="leading-relaxed">
          共感の起点にいるのは、いつも社員です。社員の熱量は、家族・友人やコミュニティを通じた「BtoCの経路」と、取引先を通じた「BtoBの経路」の両方で外へ伝わり、やがて社会全体へと広がっていきます。
        </p>
        <ol className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {ripples.map((r) => (
            <li key={r.who} className="flex flex-col gap-2 bg-background p-5">
              <span className="text-xs font-bold text-primary">{r.role}</span>
              <span className="text-lg font-bold">{r.who}</span>
              <span className="text-sm leading-relaxed">{r.body}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col gap-6">
        <SubHeading>鍵となるキーワード</SubHeading>
        <dl className="grid gap-4 md:grid-cols-2">
          {keywords.map((k) => (
            <div key={k.term} className="flex flex-col gap-2 bg-muted p-6">
              <dt className="text-lg font-bold text-primary">{k.term}</dt>
              <dd className="text-sm leading-relaxed">{k.body}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ContentBlock className="items-center text-center">
        <p className="leading-relaxed font-bold text-pretty">
          共感への投資が成果につながっているかは、経済価値・顧客価値・従業員価値の3つのものさしで測ります。
        </p>
        <MoreButton href="/approach/kpi">新しい経営指標（3つの価値）</MoreButton>
      </ContentBlock>
    </>
  )
}

const openCommunityPoints = [
  {
    title: '必要な知恵を、必要な分だけ',
    body: '固定チームではなく、経営テーマごとに最適な専門家が組織を超えて集まります。大手ファームの体制をそのまま抱えるより、合理的に変革を進められます。',
  },
  {
    title: 'クライアントも、共創メンバーの一員',
    body: 'ノウハウを自社に抱え込まず、協働を通じて共有します。プロジェクトが終わったあとも、社内に人と知恵が残ります。',
  },
  {
    title: '終わりではなく、自走が始まり',
    body: '私たちのゴールは、納品ではなくクライアントが自ら変革を回し続けられること。成果にコミットしながら伴走します。',
  },
]

export function OpenCommunityContent() {
  return (
    <>
      <ContentBlock>
        <p className="leading-relaxed">
          NODEは創業時から「利他」「オープン」「創造と成長」を掲げ、未来をつくる志を持った仲間が組織も年代も超えて集い、知恵・情熱・苦労を分かち合う「結節点（ノード）」であることを目指してきました。経営テーマに合わせて最適なプロフェッショナルが集まるコミュニティを編成し、NODEが全体の推進とつなぎ役を担いながら、構想から自走までを一貫して伴走します。
        </p>
        <img
          src="/images/336_image_pc.png"
          alt="ビジョン・価値観への共感（一般的なコミュニティ）＋協働を通じた感動の共有（協働を通じた強固なコミュニティ）"
          className="mx-auto w-full max-w-md"
        />
      </ContentBlock>
      <ul className="grid gap-4 md:grid-cols-3">
        {openCommunityPoints.map((p) => (
          <li key={p.title} className="flex flex-col gap-2 border p-6">
            <h3 className="font-bold text-primary">{p.title}</h3>
            <p className="text-sm leading-relaxed">{p.body}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

const cxConnections = [
  {
    left: '事業の成果',
    right: '人の共感',
    body: '社員やお客さまの「この会社が好きだ」という気持ちが、継続利用や推奨、売上・利益として返ってくる形をつくります。',
  },
  {
    left: '本業',
    right: '社会への価値',
    body: '社会貢献を本業と切り離さず、事業そのものの中で、利益を生みながら続けられる形にします。',
  },
  {
    left: '自社',
    right: '共創先',
    body: '思いの近い企業どうしが手を組み、1社では届けられない価値と、新しい成長の機会を生み出します。',
  },
]

export function CxConnectContent() {
  return (
    <>
      <div className="flex flex-col gap-6">
        <SubHeading>「社会によいこと」と「会社の成果」を、人の体験でつなぐ</SubHeading>
        <p className="leading-loose">
          社会のためになることをしたい。けれど、会社として成果も出さなければならない。
          <br className="hidden md:block" />
          多くの経営者・事業責任者が、この2つの間で悩んでいます。
        </p>
        <p className="leading-loose">
          NODEは、その間を
          <span className="font-bold text-primary">お客さまと社員が体験する価値</span>
          でつなぎます。商品やサービスが届くだけでなく、そこに込めた思いまで伝わったとき、人は心を動かされ、その共感が事業の成果として返ってくるからです。
        </p>
      </div>
      <ul className="grid gap-4 md:grid-cols-3">
        {cxConnections.map((c) => (
          <li key={c.left + c.right} className="flex flex-col gap-5 bg-muted p-6">
            <div className="flex flex-col items-center gap-1 border-b border-border pb-5 text-center">
              <span className="text-lg font-bold">{c.left}</span>
              <span className="text-xs font-bold text-primary">{'× 体験 ×'}</span>
              <span className="text-lg font-bold">{c.right}</span>
            </div>
            <p className="text-sm leading-relaxed">{c.body}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

const strengths = [
  {
    title: '経営の言葉と、現場の実感の両方で語れる',
    body: '大手コンサルティングファームや事業会社の経営を経験したメンバー・顧問陣が、取締役会で通じる論理と、現場の社員が腹落ちする言葉の両方で変革を進めます。',
  },
  {
    title: '言葉にならない「心の動き」まで捉える',
    body: 'アンケートやデータ分析だけでは見えない、お客さまや社員自身も言葉にできない本音まで掘り下げます。独自のウェルビーイング調査や感性の分析も活用し、経営判断の確かな起点をつくります。',
  },
  {
    title: '構想で終わらせず、事業の場で成果を証明する',
    body: '机上の提案ではなく、AIも使ってすばやく試作し、実際の商用環境で実証実験を行います。本格投資の判断を、成果の裏づけをもって行えるようにします。',
  },
  {
    title: '人と組織が自走するところまで支える',
    body: '施策をつくって終わりではなく、それを動かす社員とチームが実践の中で育ち、自分たちで改善を回し続けられるところまで伴走します。',
  },
  {
    title: '志を同じくする企業と人をつなぐ',
    body: '思いの近い企業や専門家を引き合わせ、1社では生み出せない価値を共創できるよう橋渡しをします。',
  },
]

export function StrengthsContent() {
  return (
    <ul className="flex flex-col border-t">
      {strengths.map((s) => (
        <li key={s.title} className="flex flex-col gap-2 border-b py-6 md:flex-row md:gap-10">
          <h3 className="shrink-0 text-lg leading-snug font-bold text-primary md:w-80">{s.title}</h3>
          <p className="leading-relaxed">{s.body}</p>
        </li>
      ))}
    </ul>
  )
}

export function DiscussionContent() {
  const topics = [
    '自社にとっての「共感価値」とは何か',
    'どの事業から変革に着手すべきか',
    '社会価値への投資を、どう成果として測り説明するか',
    '社内の誰を、どう巻き込むべきか',
  ]
  return (
    <>
      <div className="flex flex-col gap-6">
        <SubHeading>RFPの前に、まず経営課題の壁打ちから</SubHeading>
        <p className="leading-relaxed">
          発注を前提にせず、経営・事業の悩みをそのまま持ち込んでいただく場です。まだ言葉になっていない問題意識でも構いません。NODEのメンバーが問いを立て、課題を整理しながら、経営として議論すべき論点を一緒に洗い出します。
        </p>
      </div>
      <div className="flex flex-col gap-4">
        <p className="text-sm font-bold">たとえば、こんな論点から</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {topics.map((t) => (
            <li key={t} className="bg-muted px-5 py-4 text-sm leading-relaxed font-bold">
              {`「${t}」`}
            </li>
          ))}
        </ul>
      </div>
      <MoreButton href="/contact">お問い合わせ</MoreButton>
    </>
  )
}

const supports = [
  {
    label: 'CX',
    title: '顧客・価値づくり',
    desc: 'お客さまの心の奥にあるニーズを捉え、商品・サービス・接客を通じて、思いまで伝わる体験をつくります。',
  },
  {
    label: 'EX',
    title: '社員・人づくり',
    desc: 'パーパスを社員一人ひとりの「仕事の意味」に変え、やりがいと誇りを持って働ける組織をつくります。',
  },
  {
    label: 'Co-Creation',
    title: '共創・仲間づくり',
    desc: '取引先やパートナー企業と思いを共有し、企業の枠を超えて共感と事業機会を広げます。',
  },
]

export function CxExContent() {
  const flow = [
    { label: 'EX', title: '社員のやりがい', desc: '仕事の意味を実感し、誇りを持って働く' },
    { label: 'CX', title: 'お客さまの共感・感謝', desc: '体験を通じて、商品とともに思いが届く' },
    { label: 'Echo', title: '感謝が社員に返る', desc: 'お客さまの喜びが、次のやりがいになる' },
  ]
  return (
    <>
      <div className="flex flex-col gap-6">
        <SubHeading>3つの支援を連動させ、共感の循環をつくる</SubHeading>
        <p className="leading-relaxed">
          お客さま向けの施策だけ、社員向けの施策だけを改善しても、長くは続きません。NODEは、価値づくり・人づくり・仲間づくりを一体で設計し、共感が会社の内と外を行き来しながら大きくなっていく仕組みをつくります。
        </p>
      </div>
      <ul className="grid gap-4 md:grid-cols-3">
        {supports.map((s) => (
          <li key={s.title} className="flex flex-col gap-2 bg-muted p-6">
            <span className="text-xs font-bold text-primary">{s.label}</span>
            <h4 className="text-lg font-bold">{s.title}</h4>
            <p className="text-sm leading-relaxed">{s.desc}</p>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-4">
        <p className="text-sm font-bold">お客さまの喜びを、社員の喜びへ</p>
        <ol className="grid gap-4 md:grid-cols-3">
          {flow.map((f, i) => (
            <li key={f.label} className="relative flex flex-col gap-2 border p-6">
              <span className="text-xs font-bold text-primary">{f.label}</span>
              <h4 className="text-lg font-bold">{f.title}</h4>
              <p className="text-sm leading-relaxed">{f.desc}</p>
              {i < flow.length - 1 && (
                <ArrowRight
                  className="absolute top-1/2 -right-4 z-10 hidden size-6 -translate-y-1/2 bg-background text-primary md:block"
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ol>
        <p className="text-sm leading-relaxed text-muted-foreground">
          エンゲージメントの高い企業ほど業績も好調であること、そして世代を問わず「お客さまからの感謝」が働きがいの源泉であることは、各種の調査でも示されています。
        </p>
      </div>
    </>
  )
}

const serviceLineup = [
  { title: '共感価値経営への変革支援', note: '目指す姿と成果の測り方を定め、何から始めるかを経営とともに決めます。' },
  { title: '顧客・価値づくり（CX）', note: 'お客さまに選ばれ続け、推奨される体験と事業をつくります。' },
  { title: '社員・人づくり（EX）', note: '社員のやりがいと熱量を高め、変革を担う人と組織を育てます。' },
  { title: '共創・仲間づくり', note: '思いの近い企業と組み、1社では生み出せない成長機会をつくります。' },
]

const trialPacks = [
  { for: 'まずは経営課題を整理したい', name: '経営課題・仮説ディスカッション' },
  { for: 'お客さまの本音を、意思決定の材料にしたい', name: '2週間クイック顧客理解調査' },
  { for: '新しい事業・サービスの勝ち筋を早く確かめたい', name: '3週間クイックプロトタイプ開発＆検証' },
  { for: '変革を担う人材を、実践の中で育てたい', name: '4週間クイックPBL（課題解決型の研修）' },
  { for: '経営陣で、これからの経営の考え方をそろえたい', name: '経営層向け勉強会（共感価値経営）' },
]

const themePackages = [
  {
    title: '事業方針・経営指標づくり',
    desc: '目指す姿と、経済価値・顧客価値・従業員価値で何を測るかを決めます。',
    depts: '経営企画部・事業企画部',
  },
  {
    title: '商品体験づくり／リブランディング',
    desc: '商品やブランドに込めた思いが、お客さまにまで伝わる体験に見直します。',
    depts: '商品部・ブランド部',
  },
  {
    title: '新規事業・サービス開発',
    desc: 'お客さまに使い続けてもらえ、事業として成り立つサービスをつくります。',
    depts: '新規事業開発部・CX企画部・デジタルサービス部',
  },
  {
    title: '会員・ファンとの長期関係づくり',
    desc: '一度きりの取引ではなく、長く応援してくれるお客さまとの関係を育て、LTVを高めます。',
    depts: '事業部・マーケティング部・CRM推進部',
  },
  {
    title: 'CX変革・組織づくり',
    desc: 'お客さまへの価値を高め続けられる組織とチームをつくります。',
    depts: 'CX企画部・事業企画部・顧客価値創造部',
  },
  {
    title: 'パーパス浸透（インナーブランディング）',
    desc: '会社の思いを、社員一人ひとりが自分の仕事の意味として受け取れるようにします。',
    depts: '経営企画部・人事部門・ブランドコミュニケーション部・企業内大学',
  },
  {
    title: '変革人材の育成（PBL）',
    desc: '実際の経営課題に取り組みながら、次の変革を担う人材を育てます。',
    depts: '人事部門・企業内大学・新規事業開発部',
  },
  {
    title: '企業間の共創による成長',
    desc: '取引先やパートナー企業と思いを共有し、共同で新しい価値と事業機会を生み出します。',
    depts: '事業部・営業企画部・アライアンス推進部',
  },
]

export function PackageContent() {
  const steps = [
    { title: '構想する', desc: '経営と社員の思いを聞き、自社にとっての共感価値を言葉にする' },
    { title: '実践する', desc: '現場の業務や体験に落とし込み、小さく試して手ごたえを確かめる' },
    { title: '浸透させる', desc: '成果と物語を社内で共有し、日々の行動と文化として根づかせる' },
  ]
  return (
    <>
      <div className="flex flex-col gap-6">
        <SubHeading>NODEのサービスは、大きく4つです</SubHeading>
        <ul className="grid gap-4 sm:grid-cols-2">
          {serviceLineup.map((s) => (
            <li key={s.title} className="flex flex-col gap-2 bg-muted p-6">
              <span className="text-lg font-bold text-primary">{s.title}</span>
              <span className="leading-relaxed">{s.note}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-6">
        <SubHeading>まずは、小さく試すことから</SubHeading>
        <p className="leading-loose">
          最初から大きな投資を決める必要はありません。
          <br />
          短い期間で試し、経営として手ごたえを確かめてから次の判断ができます。
        </p>
        <ul className="flex flex-col border-t">
          {trialPacks.map((t) => (
            <li key={t.name} className="flex flex-col gap-1 border-b py-5 md:flex-row md:items-center md:gap-10">
              <span className="text-sm text-muted-foreground md:w-80 md:shrink-0">{`「${t.for}」という方に`}</span>
              <span className="text-lg font-bold">{t.name}</span>
            </li>
          ))}
        </ul>
        <MoreButton href="/contact">お問い合わせ</MoreButton>
      </div>

      <div className="flex flex-col gap-6">
        <SubHeading>経営テーマに合わせた進め方</SubHeading>
        <p className="leading-loose">取り組みたい経営テーマに合わせて、進め方の型をご用意しています。</p>
        <ul className="grid gap-4 md:grid-cols-2">
          {themePackages.map((p) => (
            <li key={p.title} className="flex flex-col gap-3 border p-6">
              <span className="text-lg font-bold">{p.title}</span>
              <span className="leading-relaxed">{p.desc}</span>
              <span className="mt-auto border-t pt-3 text-xs leading-relaxed text-muted-foreground">
                {`よくご相談いただく部署：${p.depts}`}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-6 border p-6 md:p-10">
        <span className="text-xs font-bold text-primary">Package 例</span>
        <SubHeading>共感価値経営のためのパーパス浸透支援</SubHeading>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-2 bg-muted p-5">
              <span className="text-xs font-bold text-primary">{`STEP ${i + 1}`}</span>
              <span className="font-bold">{s.title}</span>
              <span className="text-sm leading-relaxed">{s.desc}</span>
            </li>
          ))}
        </ol>
        <dl className="flex flex-col gap-1 border-t pt-6 text-sm">
          <dt className="font-bold">こんな方に</dt>
          <dd className="text-muted-foreground">パーパスを策定したが、社員の行動や事業の成果につながっていない</dd>
        </dl>
      </div>
    </>
  )
}
