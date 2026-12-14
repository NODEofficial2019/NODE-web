import { ArrowRight } from 'lucide-react'
import { ContentBlock, MoreButton, SubHeading } from '@/components/site/ui-parts'

const backgrounds = [
  { title: '合理性のコモディティ化', body: 'AIの進化により、効率や最適化は誰もが手に入れられるものになった。' },
  { title: '国内市場の成熟', body: '機能や価格だけでは選ばれにくくなり、次の成長の柱が見えにくい。' },
  { title: '社会価値と収益の両立', body: 'パーパス・CSV・サステナビリティを掲げても、経済成果との道筋が描けない。' },
]

export function PurposeContent() {
  return (
    <>
      <ContentBlock className="items-center text-center">
        <p className="text-2xl font-bold text-primary md:text-3xl">わが未知をゆく人と、ともにゆく</p>
        <p className="max-w-2xl text-sm leading-relaxed">
          ともにゆく先は、共感価値経済圏。自ら未知の道を切り拓こうとする人の隣で、ともに考え、ともに汗をかく。
        </p>
      </ContentBlock>
      <div className="flex flex-col gap-8">
        <SubHeading>答えを渡すのではなく、一緒につくる</SubHeading>
        <p className="leading-loose">
          売上や利益は、数字というひとつのものさしで測れます。
          <br />
          でも「社会にとって何がよいか」には、決まった答えがありません。
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2 border p-6">
            <span className="text-xs font-bold text-muted-foreground">よくある進め方</span>
            <p className="font-bold leading-relaxed">
              専門家が答えを用意して、
              <br />
              お客様に渡す
            </p>
          </div>
          <div className="flex flex-col gap-2 bg-primary p-6 text-primary-foreground">
            <span className="text-xs font-bold">NODEの進め方</span>
            <p className="font-bold leading-relaxed">
              お客様が自分たちの力で進める状態を、
              <br />
              一緒につくる
            </p>
          </div>
        </div>
        <p className="leading-loose">
          先の読めない時代だからこそ、完璧な準備よりも、
          <br />
          起きた変化に一緒に向き合うことを大切にしています。
        </p>
      </div>
      <div className="flex flex-col gap-6">
        <SubHeading>なぜ今、共感なのか</SubHeading>
        <p className="leading-relaxed">
          合理性で差がつかなくなったいま、人の心を動かせるかどうかが、企業の存在意義と成長を左右します。
        </p>
        <ol className="grid gap-4 md:grid-cols-3">
          {backgrounds.map((b, i) => (
            <li key={b.title} className="flex flex-col gap-2 bg-muted p-6">
              <span className="text-sm font-bold text-primary">{`背景 ${i + 1}`}</span>
              <h4 className="font-bold">{b.title}</h4>
              <p className="text-sm leading-relaxed">{b.body}</p>
            </li>
          ))}
        </ol>
        <p className="text-center text-lg leading-relaxed font-bold text-balance">
          だからこそ、人間の感情・情熱・共感が、これからの経営の要になる。
        </p>
      </div>
    </>
  )
}

export function OpenCommunityContent() {
  return (
    <ContentBlock>
      <p className="leading-relaxed">
        お客様の事業テーマに合わせて、最適なプロフェッショナルが組織を超えて集まるコミュニティを編成。NODEが全体PMとコミュニティのオーケストレーションを担い、構想から自走までを一貫して伴走します。
      </p>
      <img
        src="/images/336_image_pc.png"
        alt="ビジョン・価値観への共感（一般的なコミュニティ）＋協働を通じた感動の共有（協働を通じた強固なコミュニティ）"
        className="mx-auto w-full max-w-md"
      />
      <ul className="grid gap-3 sm:grid-cols-3">
        {['固定チームではなく、テーマごとに編成', 'お客様も共創メンバーの一員', '終わりではなく、自走が始まり'].map((t) => (
          <li key={t} className="bg-background p-4 text-sm leading-relaxed font-bold">
            {t}
          </li>
        ))}
      </ul>
    </ContentBlock>
  )
}

const cxConnections = [
  {
    left: '会社の成果',
    right: '人の共感',
    body: ['社員やお客様の「いいね」が、', '売上や利益につながるようにします。'],
  },
  {
    left: '本業',
    right: '社会のための活動',
    body: ['社会貢献を本業と切り離さず、', '事業の中で続けられる形にします。'],
  },
  {
    left: '会社',
    right: '会社',
    body: ['想いの近い会社どうしが手を組み、', '1社ではできない体験を生み出します。'],
  },
]

export function CxConnectContent() {
  return (
    <>
      <div className="flex flex-col gap-6">
        <SubHeading>「社会によいこと」と「会社の成果」を、体験でつなぐ</SubHeading>
        <p className="leading-loose">
          社会のためになることをしたい。でも、会社として成果も出したい。
          <br />
          この2つを両立させるのは、簡単ではありません。
        </p>
        <p className="leading-loose">
          NODEは、その間を<span className="font-bold text-primary">CX（お客様が体験すること）</span>でつなぎます。
          <br />
          お客様が「いいな」と感じる体験こそが、社会への価値と会社の成果を結びつけるからです。
        </p>
      </div>
      <ul className="grid gap-4 md:grid-cols-3">
        {cxConnections.map((c) => (
          <li key={c.left + c.right} className="flex flex-col gap-5 bg-muted p-6">
            <div className="flex flex-col items-center gap-1 border-b border-border pb-5 text-center">
              <span className="text-lg font-bold">{c.left}</span>
              <span className="text-xs font-bold text-primary">{'× CX ×'}</span>
              <span className="text-lg font-bold">{c.right}</span>
            </div>
            <p className="text-sm leading-relaxed">
              {c.body[0]}
              <br />
              {c.body[1]}
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}

const strengths = [
  {
    title: 'ウェルビーイングの分野に詳しい',
    body: '健康や心の豊かさに関わる市場について、使う人のこと、事業の仕組み、体験づくりの事例まで深く知っています。',
  },
  {
    title: '新しい習慣を根づかせる体験をつくれる',
    body: '「やってみよう」と思ってもらい、無理なく続けてもらうための体験を設計します。',
  },
  {
    title: 'AIを使って、すばやく形にできる',
    body: '考えるだけで終わらせず、AIを使って短い時間で試作し、反応を見ながら磨いていきます。',
  },
  {
    title: '人とチームも育てる',
    body: '施策をつくって終わりではなく、それを動かす人とチームが育つところまで支えます。',
  },
  {
    title: '会社どうしをつなげられる',
    body: '想いの近い会社どうしを引き合わせ、一緒に取り組めるよう橋渡しをします。',
  },
]

export function StrengthsContent() {
  return (
    <ul className="flex flex-col border-t">
      {strengths.map((s) => (
        <li key={s.title} className="flex flex-col gap-2 border-b py-6 md:flex-row md:gap-10">
          <h3 className="shrink-0 text-lg font-bold text-primary md:w-80">{s.title}</h3>
          <p className="leading-relaxed">{s.body}</p>
        </li>
      ))}
    </ul>
  )
}

export function DiscussionContent() {
  const topics = ['自社にとっての共感価値とは何か', 'どの事業テーマから着手すべきか', '何を、どう測るべきか', '誰を巻き込むべきか']
  return (
    <>
      <div className="flex flex-col gap-6">
        <SubHeading>RFPの前に、まず壁打ちから</SubHeading>
        <p className="leading-relaxed">
          発注を前提にせず、経営・事業の悩みをそのまま持ち込んでいただく場です。NODEのメンバーが問いを立て、課題を整理しながら、議論すべき論点を一緒に洗い出します。
        </p>
      </div>
      <div className="flex flex-col gap-4">
        <p className="text-sm font-bold">たとえば、こんな論点から</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {topics.map((t) => (
            <li key={t} className="border-l-4 border-primary bg-muted px-5 py-4 text-sm font-bold">
              {`「${t}」`}
            </li>
          ))}
        </ul>
      </div>
      <MoreButton href="/contact">お問い合わせ</MoreButton>
    </>
  )
}

export function CxExContent() {
  const flow = [
    { label: 'EX', title: '社員のやりがい', desc: '仕事の意味を実感し、誇りを持てる' },
    { label: 'CX', title: '顧客の共感・感謝', desc: '体験を通じて、思いが顧客に届く' },
    { label: 'Echo', title: '感謝が社員に返る', desc: '顧客の声が、次のやりがいになる' },
  ]
  return (
    <>
      <div className="flex flex-col gap-6">
        <SubHeading>CXとEXが響き合う仕組みをつくる</SubHeading>
        <p className="leading-relaxed">
          CXだけ、EXだけを改善しても長続きしません。現場の目線から、社員のやりがいと顧客の共感がつながる接点と仕組みを共創します。
        </p>
      </div>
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
    </>
  )
}

const serviceLineup = [
  { title: '共感価値経営の変革支援', note: '何から始めるか、方針づくりから一緒に考えます。' },
  { title: 'CX（お客様の体験）の向上支援', note: 'お客様が「いいな」と感じる体験をつくります。' },
  { title: 'EX（社員の体験）の活性化支援', note: '社員のやりがいや熱意を高めます。' },
  { title: '会社どうしの共創支援', note: '想いの近い会社と組み、新しい価値を生み出します。' },
]

const trialPacks = [
  { for: 'まずは気軽に相談したい', name: '課題・仮説ディスカッション' },
  { for: 'お客様のことをもっと知りたい', name: '2週間クイックユーザ調査' },
  { for: '新しいサービスが受け入れられるか確かめたい', name: '3週間クイックプロトタイプ開発＆検証' },
  { for: '実践を通して人や組織を育てたい', name: '4週間クイックPBL（課題解決型の研修）' },
  { for: '経営層の理解を深めたい', name: '経営層向け勉強会' },
]

const themePackages = [
  { title: '事業方針づくり', desc: '何をめざし、何で成果を測るかを決めます。', depts: '事業企画部・経営企画部' },
  { title: '商品体験づくり／リブランディング', desc: '商品やブランドの体験を見直します。', depts: '商品部・ブランド部' },
  { title: 'アプリ・サービス開発', desc: 'お客様に使い続けてもらえるサービスをつくります。', depts: 'CX企画部・デジタルサービス部・情報システム企画部' },
  { title: 'メンバーシップマーケティング', desc: '会員の方との長いおつきあいを育てます。', depts: 'マーケティング部・CRM推進部' },
  { title: 'CX変革・組織づくり', desc: 'お客様の体験をよくし続けるチームをつくります。', depts: 'CX企画部・事業企画部・顧客価値創造部' },
  { title: 'インナーブランディング', desc: '会社の想いを、社員一人ひとりが自分ごとにできるようにします。', depts: 'ブランドコミュニケーション部・営業統括部・企業内大学・人事部門' },
  { title: '人材育成（PBL）', desc: '実際の課題に取り組みながら、人を育てます。', depts: '新規事業開発部・企業内大学・人事部門' },
  { title: '共創・コマーケティング', desc: 'ほかの会社と組んで、新しい打ち手をつくります。', depts: 'メーカー営業企画部・マーケティング部・CRM推進部' },
]

export function PackageContent() {
  const steps = [
    { title: '構想する', desc: '経営・社員の思いを聞き、共感価値の言葉を定める' },
    { title: '実践する', desc: '現場の体験・業務に落とし込み、小さく試す' },
    { title: '浸透させる', desc: '成果と物語を社内に共有し、文化として根づかせる' },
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
          いきなり大きなプロジェクトにしなくても大丈夫です。
          <br />
          短い期間で試して、手ごたえを確かめてから進められます。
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
        <SubHeading>テーマに合わせた進め方</SubHeading>
        <p className="leading-loose">
          取り組みたいテーマに合わせて、進め方の型をご用意しています。
        </p>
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
        <SubHeading>共感価値経営のためのインナーブランディング支援</SubHeading>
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
          <dd className="text-muted-foreground">パーパスを策定したが、社内に浸透していない</dd>
        </dl>
      </div>
    </>
  )
}
