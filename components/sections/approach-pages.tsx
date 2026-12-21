import { CxExContent, OpenCommunityContent, StrengthsContent } from '@/components/sections/approach-blocks'
import { ProcessStepper } from '@/components/sections/process-stepper'
import { CaseLinks, RelatedCaseCards } from '@/components/sections/related-cases'
import { ServiceSystem, TrialPacks } from '@/components/sections/service-system'
import { MoreButton, SubHeading, TextLink, NoOrphan } from '@/components/site/ui-parts'

const themePackages = [
  {
    title: '事業方針・経営指標づくり',
    desc: '目指す姿と、経済価値・顧客価値・従業員価値で何を測るかを決めます。',
    caseIds: ['jt', 'tokyu'],
  },
  {
    title: '商品体験づくり／リブランディング',
    desc: '商品やブランドに込めた思いが、お客さまにまで伝わる体験に見直します。',
    caseIds: ['tokyu'],
  },
  {
    title: '新規事業・サービス開発',
    desc: 'お客さまに使い続けてもらえ、事業として成り立つサービスをつくります。',
    caseIds: ['sumitomo', 'istyle'],
  },
  {
    title: '会員・ファンとの長期関係づくり',
    desc: '一度きりの取引ではなく、長く応援してくれるお客さまとの関係を育て、LTVを高めます。',
    caseIds: ['tokyu'],
  },
  {
    title: 'パーパス浸透（インナーブランディング）',
    desc: '会社の思いを、社員一人ひとりが自分の仕事の意味として受け取れるようにします。',
    caseIds: ['tokyu'],
  },
  {
    title: '企業間の共創・データ連携',
    desc: '取引先やパートナー企業と思いとデータを共有し、共同で新しい価値と事業機会を生み出します。',
    caseIds: ['istyle', 'jt'],
  },
]

export function ServicesPage() {
  return (
    <>
      <section aria-labelledby="menus" className="flex flex-col gap-6">
        <div id="menus">
          <SubHeading>4つのサービスメニュー</SubHeading>
        </div>
        <p className="prose-width leading-8">
          <NoOrphan>{'注力テーマは「ウェルビーイング × サステナビリティ（持続的な幸せ）」。事業創造や共創は、このテーマを経済価値に変えるための手段です。すべての起点はユーザーリサーチ。中心に「どんな人たちに・どんな共感を・どんな数字で達成するか」という方針を置き、それを動かすお客さま・社員・パートナーの3つの切り口で支援します。'}</NoOrphan>
        </p>
        <ServiceSystem />
        <TextLink href="/lab/cases">事例を見る</TextLink>
      </section>

      <section aria-labelledby="themes" className="flex flex-col gap-6">
        <div id="themes">
          <SubHeading>経営テーマ別のサービス</SubHeading>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
          {themePackages.map((p) => (
            <li key={p.title} className="flex flex-col gap-4 border bg-background p-6 md:p-8">
              <span className="text-lg leading-snug font-bold text-balance md:text-xl">{p.title}</span>
              <span className="leading-7 text-foreground/85"><NoOrphan>{p.desc}</NoOrphan></span>
              <div className="mt-auto flex flex-col gap-3 border-t pt-4">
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
        <p className="prose-width leading-8">
          <NoOrphan>{'変革は、RFPの前の「壁打ち」から始まります。方針立案のディスカッションで論点をそろえ、顧客と社員の理解をもとに構想を描き、小さく試して事業の場で成果を証明し、最後は社内で回せる状態まで。各フェーズで、NODEがすることとクライアントの状態、そして小さく始めるためのメニューをご覧いただけます。'}</NoOrphan>
        </p>
      </div>
      <ProcessStepper />
      <section aria-labelledby="trial" className="flex flex-col gap-6">
        <div id="trial">
          <SubHeading>まず試せる、4つの入り口</SubHeading>
        </div>
        <p className="prose-width leading-8">
          <NoOrphan>{'いきなり大きなプロジェクトにする必要はありません。期間と目的を絞ったお試しパックから始められます。'}</NoOrphan>
        </p>
        <TrialPacks />
      </section>
      <RelatedCaseCards ids={['sumitomo', 'jt', 'tokyu']} title="構想から自走までを伴走した事例" />
      <div className="flex flex-col gap-4 bg-muted p-6 md:p-8">
        <p className="font-bold">最初から大きな投資を決める必要はありません。</p>
        <p className="prose-width text-sm leading-relaxed">
          <NoOrphan>{'まずは発注を前提としない方針立案のディスカッションから。まだ言葉になっていない問題意識でも構いません。'}</NoOrphan>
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
          <SubHeading>NODEならではの3つの強み</SubHeading>
        </div>
        <StrengthsContent />
      </section>

      <RelatedCaseCards ids={['istyle', 'sumitomo', 'jt']} title="組織を越えた共創で生まれた事例" />
    </>
  )
}
