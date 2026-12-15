import { CxExContent, OpenCommunityContent, StrengthsContent } from '@/components/sections/approach-blocks'
import { KpiView } from '@/components/sections/kpi-view'
import { ProcessStepper } from '@/components/sections/process-stepper'
import { CaseLinks, RelatedCaseCards } from '@/components/sections/related-cases'
import { ServiceMatrix } from '@/components/sections/service-matrix'
import { StakeholderMap } from '@/components/sections/stakeholder-map'
import { MoreButton, SubHeading, TextLink } from '@/components/site/ui-parts'

const themePackages = [
  {
    title: '事業方針・経営指標づくり',
    desc: '目指す姿と、経済価値・顧客価値・従業員価値で何を測るかを決めます。',
    depts: '経営企画部・事業企画部',
    caseIds: ['jt', 'tokyu'],
  },
  {
    title: '商品体験づくり／リブランディング',
    desc: '商品やブランドに込めた思いが、お客さまにまで伝わる体験に見直します。',
    depts: '商品部・ブランド部',
    caseIds: ['tokucha'],
  },
  {
    title: '新規事業・サービス開発',
    desc: 'お客さまに使い続けてもらえ、事業として成り立つサービスをつくります。',
    depts: '新規事業開発部・CX企画部・デジタルサービス部',
    caseIds: ['sumitomo', 'dozo'],
  },
  {
    title: '会員・ファンとの長期関係づくり',
    desc: '一度きりの取引ではなく、長く応援してくれるお客さまとの関係を育て、LTVを高めます。',
    depts: '事業部・マーケティング部・CRM推進部',
    caseIds: ['tokyu'],
  },
  {
    title: 'パーパス浸透（インナーブランディング）',
    desc: '会社の思いを、社員一人ひとりが自分の仕事の意味として受け取れるようにします。',
    depts: '経営企画部・人事部門・ブランドコミュニケーション部',
    caseIds: ['tokucha'],
  },
  {
    title: '企業間の共創・データ連携',
    desc: '取引先やパートナー企業と思いとデータを共有し、共同で新しい価値と事業機会を生み出します。',
    depts: '事業部・営業企画部・アライアンス推進部',
    caseIds: ['istyle', 'dozo'],
  },
]

export function ServicesPage() {
  return (
    <>
      <section aria-labelledby="matrix" className="flex flex-col gap-6">
        <div id="matrix">
          <SubHeading>支援領域 × 注力テーマ</SubHeading>
        </div>
        <p className="leading-relaxed">
          NODEの支援は、4つの支援領域（サービス）と、NODEが主軸として取り組む2つの社会テーマの掛け合わせで成り立っています。同じ「ユーザーリサーチ」でも、ウェルビーイングの領域では人の幸せの実感を、共創の領域では企業を越えたデータと兆しを扱います。
        </p>
        <ServiceMatrix />
      </section>

      <section aria-labelledby="stakeholder" className="flex flex-col gap-6">
        <div id="stakeholder">
          <SubHeading>立場ごとの悩みと、効く支援領域・KPI</SubHeading>
        </div>
        <p className="leading-relaxed">
          同じ「共感価値経営」でも、経営層、事業部長、人事・ブランド部門では、悩みの形が違います。それぞれの悩みに、どの支援領域が効き、どんなKPIで成果を測るのかを整理しました。
        </p>
        <StakeholderMap />
      </section>

      <section aria-labelledby="kpi" className="flex scroll-mt-24 flex-col gap-6">
        <div id="kpi">
          <SubHeading>成果を測る、3つの価値</SubHeading>
        </div>
        <p className="leading-relaxed">
          売上・利益（経済価値）に、顧客価値と従業員価値を加えた3つのものさしで、共感への投資が将来の収益につながっているかを測ります。
        </p>
        <KpiView />
      </section>

      <section aria-labelledby="themes" className="flex flex-col gap-6">
        <div id="themes">
          <SubHeading>経営テーマ別のサービス</SubHeading>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {themePackages.map((p) => (
            <li key={p.title} className="flex flex-col gap-3 border p-6">
              <span className="text-lg font-bold">{p.title}</span>
              <span className="leading-relaxed">{p.desc}</span>
              <span className="text-xs leading-relaxed text-muted-foreground">{`よくご相談いただく部署：${p.depts}`}</span>
              <div className="mt-auto flex flex-col gap-2 border-t pt-3">
                <span className="text-xs font-bold">関連事例</span>
                <CaseLinks ids={p.caseIds} />
              </div>
            </li>
          ))}
        </ul>
        <TextLink href="/lab/cases">すべての事例を見る</TextLink>
      </section>

      <MoreButton href="/contact">支援について相談する</MoreButton>
    </>
  )
}

export function ProcessPage() {
  return (
    <>
      <div className="flex flex-col gap-6">
        <SubHeading>構想 → 実証 → 実装・自走</SubHeading>
        <p className="leading-relaxed">
          変革は、RFPの前の「壁打ち」から始まります。方針立案のディスカッションで論点をそろえ、顧客と社員の理解をもとに構想を描き、小さく試して事業の場で成果を証明し、最後は社内で回せる状態まで。各フェーズで、NODEがすることとクライアントの状態、そして小さく始めるためのメニューをご覧いただけます。
        </p>
      </div>
      <ProcessStepper />
      <RelatedCaseCards ids={['sumitomo', 'jt', 'tokyu']} title="構想から自走までを伴走した事例" />
      <div className="flex flex-col gap-4 bg-muted p-6 md:p-8">
        <p className="font-bold">最初から大きな投資を決める必要はありません。</p>
        <p className="text-sm leading-relaxed">
          まずは発注を前提としない方針立案のディスカッションから。まだ言葉になっていない問題意識でも構いません。
        </p>
        <MoreButton href="/contact">ディスカッションを申し込む</MoreButton>
      </div>
    </>
  )
}

export function HowWeWorkPage() {
  return (
    <>
      <section aria-labelledby="organization" className="flex flex-col gap-6">
        <div id="organization">
          <SubHeading>オープンコミュニティ型ファーム ― 支援を実現する組織形態</SubHeading>
        </div>
        <OpenCommunityContent />
        <TextLink href="/community">ともにゆく仲間（Community）を見る</TextLink>
      </section>

      <section className="flex flex-col gap-6">
        <CxExContent />
      </section>

      <section aria-labelledby="strengths" className="flex flex-col gap-6">
        <div id="strengths">
          <SubHeading>NODEの強み</SubHeading>
        </div>
        <StrengthsContent />
      </section>

      <RelatedCaseCards ids={['istyle', 'sumitomo', 'jt']} title="組織を越えた共創で生まれた事例" />
    </>
  )
}
