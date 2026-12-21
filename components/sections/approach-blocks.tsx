import { ArrowRight } from 'lucide-react'
import { ContentBlock, SubHeading, NoOrphan } from '@/components/site/ui-parts'
import { CycleDiagram } from '@/components/sections/cycle-diagram'
import { companyProfile } from '@/lib/content'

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

const walls = [
  {
    tone: 'economic',
    label: 'ビジネス活動',
    sub: '経済活動の増幅',
    wall: '数字のためだけに働く虚しさ',
    body: '売上や利益は欠かせない。けれど、その先が誰かのお金儲けだけなら、働く人もお客さまも意味を感じられなくなります。',
  },
  {
    tone: 'social',
    label: '社会活動',
    sub: '人の幸せの増幅',
    wall: '続けられない、という壁',
    body: '人の幸せのための活動も、無償の頑張りに頼れば燃え尽き、資金が尽きれば続けられません。',
  },
] as const

const bridges = [
  { from: '経済価値', to: '社会価値', title: '事業起点', body: '既存の事業に、社会への価値を組み込んでいく。' },
  { from: '社会価値', to: '経済的な持続性', title: '社会起点', body: '社会のための活動を、続けられる収益モデルへ変えていく。' },
]

const firmContrast = [
  { axis: 'チームのつくり方', closed: '社内の固定チームで対応する', open: 'テーマごとに、社内外の専門家が集まる' },
  { axis: '知恵の扱い方', closed: 'ノウハウを自社に抱え込む', open: '協働を通じて、クライアントと共有する' },
  { axis: 'ゴール', closed: '正解を納品して終わる', open: 'クライアントが自走できる状態をつくる' },
]

export function PurposeContent() {
  return (
    <>
      <ContentBlock className="items-center text-center">
        <p className="text-2xl leading-snug font-bold text-primary md:text-3xl">
          <span className="inline-block">わが未知をゆく人と、</span>
          <span className="inline-block">共にゆく</span>
        </p>
        <p className="max-w-2xl leading-relaxed font-bold text-pretty">
          <span className="inline-block">「共感価値経営」のCX伴走者 ―</span>{' '}
          <span className="inline-block">経済価値と社会価値の両立をデザインし、</span>
          <span className="inline-block">共感価値経済圏を最大化する</span>
        </p>
      </ContentBlock>

      <div className="flex flex-col items-center gap-5 text-center">
        <h1 className="text-2xl leading-snug font-bold text-balance md:text-3xl">
          <span className="inline-block">社会価値と経済価値を、</span>
          <span className="inline-block">どう両立するか。</span>
        </h1>
        <p className="prose-width leading-8 text-pretty">
          <NoOrphan>{'企業経営に、売上・利益・KGI/KPIといった数字は欠かせません。一方で、数字だけを追いかけると、社員もお客さまも虚しさを感じてしまう時代です。相反しがちなこの2つに、どう折り合いをつけ、両立させるか。それがNODEの主題です。'}</NoOrphan>
        </p>
      </div>

      <section aria-labelledby="walls-heading" className="flex flex-col gap-6">
        <div id="walls-heading">
          <SubHeading>根源的な問い ― 両極にある、2つの壁</SubHeading>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {walls.map((w) => (
            <li
              key={w.label}
              className={`flex flex-col gap-3 border-t-4 bg-muted p-6 md:p-8 ${w.tone === 'economic' ? 'border-secondary' : 'border-accent'}`}
            >
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className={`text-lg font-bold ${w.tone === 'economic' ? 'text-secondary' : 'text-accent'}`}>{w.label}</span>
                <span className="text-sm text-muted-foreground">{`（${w.sub}）`}</span>
              </p>
              <h3 className="text-xl leading-snug font-bold">{w.wall}</h3>
              <p className="text-sm leading-relaxed"><NoOrphan>{w.body}</NoOrphan></p>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-5 border-2 border-primary p-6 md:p-8">
          <p className="text-sm font-bold text-primary">NODEの役割</p>
          <p className="text-lg leading-relaxed font-bold text-balance md:text-xl">
            経済的な合理性を否定するのではなく、両極をつなぎ、価値と経済がともに循環・拡大する経営をつくる。
          </p>
          <ul className="grid gap-3 md:grid-cols-2">
            {bridges.map((b) => (
              <li key={b.title} className="flex flex-col gap-2 bg-muted p-5">
                <span className="text-sm font-bold text-primary">{b.title}</span>
                <span className="flex flex-wrap items-center gap-2 font-bold">
                  {b.from}
                  <ArrowRight className="size-4 text-primary" aria-label="から" />
                  {b.to}
                </span>
                <span className="text-sm leading-relaxed"><NoOrphan>{b.body}</NoOrphan></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="flex flex-col gap-6">
        <SubHeading>価値が循環する、共感価値経営のかたち</SubHeading>
        <p className="prose-width leading-8">
          <NoOrphan>{'顧客・パートナー・自社（社会）の三者が、価値を循環させながらともに成長していく。社会価値と経済価値はどちらかを選ぶものではなく、ひとつの循環として両立できる。それを、数字で確かめながら進めます。'}</NoOrphan>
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
              <p className="text-sm leading-relaxed"><NoOrphan>{b.body}</NoOrphan></p>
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
        <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed font-bold text-balance">
          お客さまにも社員にも、共感でつながるコミュニティをどれだけ育てられるか。それが、これからの成長戦略の中核になります。
        </p>
      </div>

      <section aria-labelledby="firm-heading" className="flex flex-col gap-6">
        <div id="firm-heading">
          <SubHeading>Open Community Firm ― 社内外の知恵をつなぐ組織</SubHeading>
        </div>
        <p className="prose-width leading-8">
          <NoOrphan>{'NODEは、従来のクローズドなコンサルティングファームとは違う形を選んでいます。経営テーマに合わせて社内外の知恵をつなぎ、クライアントと一緒に事業をつくります。'}</NoOrphan>
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">従来のファームとオープンコミュニティ型ファームの比較</caption>
            <thead>
              <tr className="border-b-2 border-primary">
                <th scope="col" className="w-36 py-3 pr-4 font-bold">観点</th>
                <th scope="col" className="py-3 pr-4 font-bold text-muted-foreground">従来のファーム</th>
                <th scope="col" className="py-3 font-bold text-primary">NODE</th>
              </tr>
            </thead>
            <tbody>
              {firmContrast.map((row) => (
                <tr key={row.axis} className="border-b">
                  <th scope="row" className="py-4 pr-4 font-bold">{row.axis}</th>
                  <td className="py-4 pr-4 leading-relaxed text-muted-foreground">{row.closed}</td>
                  <td className="py-4 leading-relaxed font-bold">{row.open}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="profile-heading" className="flex flex-col gap-6">
        <div id="profile-heading">
          <SubHeading>会社概要</SubHeading>
        </div>
        <dl className="flex flex-col border-t">
          {companyProfile.map((row) => (
            <div key={row.term} className="flex flex-col gap-1 border-b py-4 md:flex-row md:gap-8">
              <dt className="shrink-0 text-sm font-bold md:w-36">{row.term}</dt>
              <dd className="text-sm leading-relaxed">{row.desc}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}

const expansions = [
  {
    channel: 'BtoCを通じた拡大',
    who: 'ファン・友人',
    bond: '感謝・共感',
    focus: 'こと中心',
    body: '豊かな生活文化と共感を組み合わせ、CX/EXトータルエクスペリエンスで広げる。',
  },
  {
    channel: 'BtoBを通じた拡大',
    who: '取引先',
    bond: '理解・共感',
    focus: 'もの中心',
    body: '利害関係と共感を組み合わせ、リテールメディアやコマーケティングで広げる。',
  },
]

function ExpansionCard({ item }: { item: (typeof expansions)[number] }) {
  return (
    <div className="flex w-full flex-col gap-2 border bg-background p-5">
      <span className="text-xs font-bold text-primary">{item.channel}</span>
      <span className="text-lg font-bold">{item.who}</span>
      <span className="flex flex-wrap gap-2 text-xs font-bold">
        <span className="bg-muted px-2 py-0.5">{item.bond}</span>
        <span className="bg-muted px-2 py-0.5">{item.focus}</span>
      </span>
      <span className="text-sm leading-relaxed text-foreground/85">
        <NoOrphan>{item.body}</NoOrphan>
      </span>
    </div>
  )
}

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
    term: 'CX×EXトータルエクスペリエンス',
    body: 'お客さまの体験（CX）と社員の体験（EX）を別々に改善するのではなく、連動させて設計すること。お客さまの喜びが社員の喜びとなり、次の良い体験を生みます。',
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
        <p className="prose-width leading-8">
          <NoOrphan>{'共感価値経済圏とは、商品やサービスが「売れる」だけでなく、企業の思いに共感した人が買い続け、周囲に勧め、ともに価値を広げてくれる状態のことです。機能や価格では差がつきにくい時代に、共感でつながる人の輪そのものが、競合に真似されにくい成長の基盤になります。'}</NoOrphan>
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <SubHeading>従来のビジネスと、何が違うのか</SubHeading>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">従来のビジネスと共感価値経済圏の比較</caption>
            <thead>
              <tr className="border-b-2 border-primary">
                <th scope="col" className="w-32 py-3 pr-4 font-bold">
                  観点
                </th>
                <th scope="col" className="py-3 pr-4 font-bold text-muted-foreground">
                  従来のビジネス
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

      <section aria-labelledby="mechanism-heading" className="flex flex-col gap-6">
        <div id="mechanism-heading">
          <SubHeading>共感価値経済圏が広がる仕組み</SubHeading>
        </div>
        <p className="prose-width leading-8">
          <NoOrphan>{'熱源になるのは、社内と社外にまたがる「思いを共有するコミュニティ」です。そこから、お客さまとの関係（BtoC）と取引先との関係（BtoB）の両方向へ、熱量と経済的な成果が広がっていきます。'}</NoOrphan>
        </p>
        <figure aria-labelledby="mechanism-caption" className="flex flex-col gap-4">
          <div className="grid items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)_auto_minmax(0,1fr)]">
            <div className="order-3 flex md:order-1">
              <ExpansionCard item={expansions[0]} />
            </div>
            <div aria-hidden="true" className="order-2 flex justify-center text-primary md:items-center">
              <ArrowRight className="size-5 rotate-90 md:rotate-180" />
            </div>
            <div className="order-1 flex flex-col gap-2 md:order-3">
              <div className="border border-dashed border-primary px-4 py-3 text-center text-sm font-bold text-primary">
                パーパス・リーダーシップによる着火
              </div>
              <div aria-hidden="true" className="flex justify-center text-primary">
                <ArrowRight className="size-4 rotate-90" />
              </div>
              <div className="flex flex-1 flex-col items-center justify-center gap-2 bg-primary p-5 text-center text-primary-foreground">
                <span className="text-xs font-bold opacity-90">共感経済圏の熱源</span>
                <span className="text-lg leading-snug font-bold md:text-xl">思いを共有するコミュニティ</span>
                <span className="border border-primary-foreground/60 px-2 py-0.5 text-xs font-bold">社内 ＋ 社外</span>
              </div>
            </div>
            <div aria-hidden="true" className="order-4 flex justify-center text-primary md:items-center">
              <ArrowRight className="size-5 rotate-90 md:rotate-0" />
            </div>
            <div className="order-5 flex">
              <ExpansionCard item={expansions[1]} />
            </div>
          </div>
          <figcaption id="mechanism-caption" className="border-t-2 border-primary pt-4 text-center text-lg leading-relaxed font-bold text-balance">
            商品・サービスが届くだけでなく、思いが伝わる「共感経路」のデザインとマネジメントへ
          </figcaption>
        </figure>
      </section>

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
        <p className="prose-width leading-8">
          <NoOrphan>{'NODEは創業時から「利他」「オープン」「創造と成長」を掲げ、未来をつくる志を持った仲間が組織も年代も超えて集い、知恵・情熱・苦労を分かち合う「結節点（ノード）」であることを目指してきました。経営テーマに合わせて最適なプロフェッショナルが集まるコミュニティを編成し、NODEが全体の推進とつなぎ役を担いながら、構想から自走までを一貫して伴走します。'}</NoOrphan>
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
            <p className="text-sm leading-relaxed"><NoOrphan>{p.body}</NoOrphan></p>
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
        <p className="prose-width leading-loose">
          社会のためになることをしたい。けれど、会社として成果も出さなければならない。
          <br className="hidden md:block" />
          <NoOrphan>{'多くの経営者・事業責任者が、この2つの間で悩んでいます。'}</NoOrphan>
        </p>
        <p className="prose-width leading-loose">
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
            <p className="text-sm leading-relaxed"><NoOrphan>{c.body}</NoOrphan></p>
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
          <p className="prose-width leading-8"><NoOrphan>{s.body}</NoOrphan></p>
        </li>
      ))}
    </ul>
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
        <p className="prose-width leading-8">
          <NoOrphan>{'お客さま向けの施策だけ、社員向けの施策だけを改善しても、長くは続きません。NODEは、価値づくり・人づくり・仲間づくりを一体で設計し、共感が会社の内と外を行き来しながら大きくなっていく仕組みをつくります。'}</NoOrphan>
        </p>
      </div>
      <ul className="grid gap-4 md:grid-cols-3">
        {supports.map((s) => (
          <li key={s.title} className="flex flex-col gap-2 bg-muted p-6">
            <span className="text-xs font-bold text-primary">{s.label}</span>
            <h4 className="text-lg font-bold">{s.title}</h4>
            <p className="text-sm leading-relaxed"><NoOrphan>{s.desc}</NoOrphan></p>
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
              <p className="text-sm leading-relaxed"><NoOrphan>{f.desc}</NoOrphan></p>
              {i < flow.length - 1 && (
                <ArrowRight
                  className="absolute top-1/2 -right-4 z-10 hidden size-6 -translate-y-1/2 bg-background text-primary md:block"
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ol>
        <p className="prose-width text-sm leading-relaxed text-muted-foreground">
          <NoOrphan>{'エンゲージメントの高い企業ほど業績も好調であること、そして世代を問わず「お客さまからの感謝」が働きがいの源泉であることは、各種の調査でも示されています。'}</NoOrphan>
        </p>
      </div>
    </>
  )
}
