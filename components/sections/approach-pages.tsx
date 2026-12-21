import { OpenCommunityContent, StrengthsContent } from '@/components/sections/approach-blocks'
import { ProcessStepper } from '@/components/sections/process-stepper'
import { RelatedCaseCards } from '@/components/sections/related-cases'
import { ServiceSystem, TrialPacks } from '@/components/sections/service-system'
import { MoreButton, SubHeading, TextLink, NoOrphan } from '@/components/site/ui-parts'

export function ServicesPage() {
  return (
    <>
      <section aria-labelledby="menus" className="flex flex-col gap-6">
        <div id="menus">
          <SubHeading>注力テーマ×支援領域</SubHeading>
        </div>
        <p className="prose-width leading-8">
          <NoOrphan>{'ウェルビーイング × サステナビリティを経済価値につなげる方針を定め、お客さま・社員・パートナーとの取り組みを支援します。リサーチは方針を深めるために活用し、方針立案ディスカッションから具体的な実践まで伴走します。'}</NoOrphan>
        </p>
        <ServiceSystem />
        <TextLink href="/lab/cases">事例を見る</TextLink>
      </section>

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
