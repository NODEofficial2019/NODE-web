import { CxExContent, OpenCommunityContent, StrengthsContent } from '@/components/sections/approach-blocks'
import { BusinessCreationStructure } from '@/components/sections/business-creation'
import { ProcessStepper } from '@/components/sections/process-stepper'
import { RelatedCaseCards } from '@/components/sections/related-cases'
import { ServiceMatrix } from '@/components/sections/service-matrix'
import { StakeholderMap } from '@/components/sections/stakeholder-map'
import { MoreButton, SubHeading, TextLink } from '@/components/site/ui-parts'

export function ServicesPage() {
  return (
    <>
      <section aria-labelledby="structure" className="flex flex-col gap-6">
        <div id="structure">
          <SubHeading>事業・サービス創造の支援の全体像</SubHeading>
        </div>
        <p className="leading-relaxed">
          NODEの支援の主軸は、新しい時代の事業・サービスを生み出すことです。「共創」と「ウェルビーイング」の2つのテーマを柱に、ユーザーリサーチやCX設計、データ分析といった手段を、事業創造を実現するための構成パーツとして組み合わせます。
        </p>
        <BusinessCreationStructure />
      </section>

      <section aria-labelledby="matrix" className="flex flex-col gap-6">
        <div id="matrix">
          <SubHeading>テーマ × 構成パーツの組み合わせ</SubHeading>
        </div>
        <p className="leading-relaxed">
          同じ「ユーザーリサーチ」でも、ウェルビーイング事業創造では人の幸せの実感を、共創による事業創造では企業を越えたデータと兆しを扱います。テーマごとに、各パーツの使い方と関連事例をまとめました。
        </p>
        <ServiceMatrix />
      </section>

      <section aria-labelledby="stakeholder" className="flex flex-col gap-6">
        <div id="stakeholder">
          <SubHeading>よくある悩みと、効く支援領域</SubHeading>
        </div>
        <p className="leading-relaxed">
          事業・サービス創造に取り組む企業からよく寄せられる悩みに対して、どの支援領域がどう効くのかを整理しました。
        </p>
        <StakeholderMap />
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
