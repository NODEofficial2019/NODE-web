import { Fragment } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ContentBlock, SubHeading, NoOrphan, Phrases, TextLink } from '@/components/site/ui-parts'
import { ValueNumberDiagram } from '@/components/sections/value-number-diagram'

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
    wall: '数字だけでは、長く選ばれにくい壁',
    body: '売上や利益は欠かせない。/けれど、数字や効率だけを追う事業では、働く人もお客さまも意味を感じにくく、成熟市場では差別化も難しくなる。',
  },
  {
    tone: 'social',
    label: '社会活動',
    sub: '人の幸せの増幅',
    wall: '思いだけでは、続けられない壁',
    body: '社会や人の幸せへの思いは欠かせない。/けれど、善意や無償の頑張りだけでは現場も資金も尽きてしまうし、収益を生む仕組みがなければ価値を届け続けることが困難です。',
  },
] as const

const bridges = [
  { from: '経済価値', to: '社会価値', title: '事業起点', body: '既存の事業に、社会への価値を組み込んでいく。' },
  { from: '社会価値', to: '経済的な持続性', title: '社会起点', body: '社会のための活動を、続けられる収益モデルへ変えていく。' },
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
          <span className="inline-block">「共感価値経営」の伴走者 ―</span>{' '}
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
          <NoOrphan>{'売上や利益は、企業が活動を続けるために欠かせません。一方で、数字だけを追っていては、'}</NoOrphan>
          <br />
          <NoOrphan>{'働く人やお客さまから長く選ばれ続けることは難しい。社会への思いも収益を生む仕組みがなければ続けられません。'}</NoOrphan>
          <br />
          <NoOrphan>{'経済価値と社会価値をどう両立するか。それがNODEの考える共感価値経営です。'}</NoOrphan>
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
              <p className="phrase-break text-sm leading-relaxed">
                {w.body.split('/').map((line, i) => (
                  <Fragment key={line}>
                    {i > 0 && <br />}
                    <NoOrphan tail={4}>{line}</NoOrphan>
                  </Fragment>
                ))}
              </p>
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
        <SubHeading>価値と数字が循環する、共感価値経営のかたち</SubHeading>
        <p className="prose-width leading-8">
          <NoOrphan>{'変革を志す社員と生活者は、いきなり共感し合うわけではありません。人が日常のどこに心を動かし、何に違和感や幸せを感じているのか。その情緒・機微を捉えるユーザーリサーチこそが、共感の源泉です。そこで同じ景色を共有した社員と生活者が、まずは小さな「数値成果（経済価値）」を生み出し、その確かな成果が経営陣や他の社員を動かして、組織全体と社会へ循環が広がっていきます。'}</NoOrphan>
        </p>
        <ValueNumberDiagram />
      </div>

      <section
        aria-labelledby="handoff-heading"
        className="flex flex-col gap-6 bg-primary p-7 text-primary-foreground md:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
      >
        <div className="flex flex-col gap-3">
          <h3 id="handoff-heading" className="text-xl leading-snug font-bold text-balance md:text-2xl">
            <Phrases text="だからNODEは、「ユーザーリサーチ」を起点に支援します。" />
          </h3>
          <p className="leading-8">
            <NoOrphan>{'共感の源泉を見つけ、まずは小さな「数値成果（クイックウィン）」を生み、経営陣と全社を動かしていく。NODEがどのようにその変革を設計・伴走するのか、具体的なアプローチをご覧ください。'}</NoOrphan>
          </p>
        </div>
        <Link
          href="/approach"
          className="group inline-flex w-fit shrink-0 items-center gap-2 bg-background px-6 py-3.5 text-sm font-bold text-primary transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
        >
          NODEの支援アプローチ（Approach）を見る
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
        </Link>
      </section>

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
          {eras.map((e, i) => {
            const isFuture = i === eras.length - 1
            const isPast = i === 0
            return (
              <li
                key={e.era}
                className={`flex flex-col gap-1 p-5 ${isFuture ? 'bg-primary text-primary-foreground' : isPast ? 'bg-muted text-foreground' : 'bg-primary/20 text-foreground'}`}
              >
                <span className={`text-xs font-bold ${isFuture ? 'text-primary-foreground' : 'text-primary'}`}>{e.era}</span>
                <span className="text-lg font-bold">{e.focus}</span>
                <span className={`text-sm leading-relaxed ${isFuture ? 'text-primary-foreground' : 'text-muted-foreground'}`}>{`競争力の源泉：${e.assets}`}</span>
              </li>
            )
          })}
          </ol>
        </div>
        <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed font-bold text-balance">
          お客さまにも社員にも、共感でつながるコミュニティをどれだけ育てられるか。それが、これからの成長戦略の中核になります。
        </p>
      </div>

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

function FlowArrow() {
  return (
    <li aria-hidden="true" className="flex justify-center text-primary lg:items-center">
      <ArrowRight className="size-5 rotate-90 lg:rotate-0" />
    </li>
  )
}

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
        <p className="leading-8">
          <NoOrphan>{'起点は、変革を志す一部の社員と、より良い暮らしや社会への貢献を求める生活者の共感です。そこから生まれた小さな数値成果（クイックウィン）が経営陣や他の社員を動かし、社内外にまたがる「思いを共有するコミュニティ」が熱源になります。その熱量と経済的な成果は、お客さまとの関係（BtoC）と取引先との関係（BtoB）の両方向へ広がっていきます。'}</NoOrphan>
        </p>
        <figure aria-labelledby="mechanism-caption" className="flex flex-col gap-4">
          <ol
            aria-label="社員と生活者の共感から、クイックウィンを経てコミュニティが熱源となり、BtoC・BtoBへ広がり、共感経路のデザインへ進む流れ"
            className="grid items-stretch gap-3 lg:grid-cols-[minmax(0,0.9fr)_auto_minmax(0,1fr)_auto_minmax(0,1.3fr)_auto_minmax(0,0.9fr)]"
          >
            <li className="flex flex-col items-center justify-center gap-2 border border-dashed border-primary p-4 text-center">
              <span className="text-xs font-bold text-muted-foreground">STEP 1｜小さな起点</span>
              <span className="leading-snug font-bold text-primary">
                <Phrases text="変革を志す社員 × 生活者の共感" />
              </span>
            </li>
            <FlowArrow />
            <li className="flex flex-col items-center justify-center gap-2 bg-primary p-5 text-center text-primary-foreground">
              <span className="text-xs font-bold opacity-90">STEP 2｜共感経済圏の熱源</span>
              <span className="text-lg leading-snug font-bold">思いを共有するコミュニティ</span>
              <span className="border border-primary-foreground/60 px-2 py-0.5 text-xs font-bold">社内 ＋ 社外</span>
              <span className="text-xs leading-relaxed opacity-90">
                <Phrases text="成果を見た経営陣・他の社員も加わり、組織全体へ" />
              </span>
            </li>
            <FlowArrow />
            <li className="flex flex-col gap-2">
              <span className="text-center text-xs font-bold text-primary">STEP 3｜両方向へ広がる</span>
              <ExpansionCard item={expansions[0]} />
              <ExpansionCard item={expansions[1]} />
            </li>
            <FlowArrow />
            <li className="flex flex-col items-center justify-center gap-2 border-2 border-primary bg-muted p-5 text-center">
              <span className="text-xs font-bold text-primary">STEP 4｜目指す姿</span>
              <span className="leading-relaxed font-bold">
                {['思いが伝わる', '「共感経路」を、', '数字で確かめながら', 'デザイン・', 'マネジメントする'].map((part) => (
                  <span key={part} className="inline-block">
                    {part}
                  </span>
                ))}
              </span>
            </li>
          </ol>
          <figcaption id="mechanism-caption" className="sr-only">
            変革を志す社員と生活者の共感から小さな数値成果（クイックウィン）が生まれ、成果を見た経営陣や他の社員も加わって、社内外の思いを共有するコミュニティが熱源となる。そこからBtoCとBtoBの両方向へ広がり、思いが伝わる共感経路を数字で確かめながらデザイン・マネジメントする。
          </figcaption>
        </figure>
        <TextLink href="/purpose/purpose">価値と数字が循環する、共感価値経営のかたちを見る</TextLink>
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
          <li key={p.title} className="flex flex-col gap-3 border p-6 md:p-7">
            <h3 className="leading-snug font-bold text-primary">
              <Phrases text={p.title} />
            </h3>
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
    title: '人の情緒や些細な機微を、構造にする洞察力',
    body: '機能を確かめるだけの調査ではなく、お客さまや社員の気持ちの動きまで掘り下げ、経営判断に使える形に整理します。',
  },
  {
    title: 'AI・データ活用と、世界の先端に学ぶ研究基盤',
    body: 'AIやデータを使った分析に加え、海外視察などを通じて先端の取り組みを研究し続けています。',
  },
  {
    title: '正解を納品せず、自走する状態をつくる実装力',
    body: '現場のミドル層と一緒に手を動かし、クライアントが自分たちで改善を回し続けられる状態まで伴走します。',
  },
]

export function StrengthsContent() {
  return (
    <ul className="flex flex-col border-t">
      {strengths.map((s) => (
        <li key={s.title} className="flex flex-col gap-2 border-b py-6 lg:flex-row lg:gap-10">
          <h3 className="shrink-0 text-lg leading-snug font-bold text-primary lg:w-80">
            <Phrases text={s.title} />
          </h3>
          <p className="prose-width leading-8"><NoOrphan>{s.body}</NoOrphan></p>
        </li>
      ))}
    </ul>
  )
}
