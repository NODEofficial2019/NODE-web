import { getSection } from '@/lib/sitemap'
import { HomeHero } from '@/components/sections/home-hero'
import { SanpoYoshiDiagram } from '@/components/sections/sanpo-yoshi-diagram'
import { BusinessCreationStructure } from '@/components/sections/business-creation'
import { NodeDiagram } from '@/components/sections/community-blocks'
import { CasesExplorer } from '@/components/sections/cases-explorer'
import { InsightsList } from '@/components/sections/insights-block'
import { Container, MoreButton, SectionHeading, TextLink } from '@/components/site/ui-parts'
import { cn } from '@/lib/utils'

const sanpoFlows = [
  { from: '自社・社会', to: '顧客', body: '思いを込めた商品・サービスが、共感される体験として届く' },
  { from: '顧客', to: 'パートナー', body: 'お客さまの共感と推奨が、取引先・協業先の機会を広げる' },
  { from: 'パートナー', to: '自社・社会', body: '組織を越えた共創が、次の新しい価値と成長を生む' },
]

function Band({ muted = false, children }: { muted?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn(muted && 'bg-muted')}>
      <Container className="flex flex-col gap-12 py-20 md:py-28">{children}</Container>
    </div>
  )
}

export default function Home() {
  const purpose = getSection('purpose')
  const approach = getSection('approach')
  const lab = getSection('lab')
  const community = getSection('community')

  return (
    <>
      <HomeHero />

      <Band muted>
        <section aria-labelledby="purpose" className="grid gap-12 md:grid-cols-[1fr_1fr] md:items-center md:gap-16">
          <div className="mx-auto w-full max-w-md md:order-2">
            <SanpoYoshiDiagram />
          </div>
          <div className="flex flex-col gap-8 md:order-1">
            <SectionHeading id="purpose" title={purpose.label} sub="わが未知をゆく人と、ともにゆく" />
            <p className="leading-relaxed text-pretty">
              顧客・パートナー・自社（社会）の三者が、価値を循環させながらともに成長する。NODEは、現代の「三方よし」である共感価値経営を、事業とサービスの創造を通じて実現します。
            </p>
            <ol className="flex flex-col border-t border-foreground/15">
              {sanpoFlows.map((f) => (
                <li key={f.from} className="flex flex-col gap-1 border-b border-foreground/15 py-4">
                  <span className="text-sm font-bold text-primary">{`${f.from} → ${f.to}`}</span>
                  <span className="text-sm leading-relaxed">{f.body}</span>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              <TextLink href="/purpose/purpose">パーパス</TextLink>
              <TextLink href="/purpose/empathy-economy">共感価値経済圏とは</TextLink>
            </div>
          </div>
        </section>
      </Band>

      <Band>
        <section aria-labelledby="approach" className="flex flex-col gap-12">
          <SectionHeading id="approach" title={approach.label} sub={approach.title} lead={approach.lead} />
          <BusinessCreationStructure compact />
          <MoreButton href={approach.href}>アプローチを詳しく見る</MoreButton>
        </section>
      </Band>

      <Band muted>
        <section aria-labelledby="lab" className="flex flex-col gap-12">
          <SectionHeading id="lab" title={lab.label} sub={lab.title} lead={lab.lead} />
          <div className="flex flex-col gap-6">
            <h3 className="font-condensed text-sm font-medium tracking-[0.2em] text-primary uppercase">Cases</h3>
            <CasesExplorer limit={3} showFilter={false} />
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="font-condensed text-sm font-medium tracking-[0.2em] text-primary uppercase">Insights</h3>
            <InsightsList limit={4} />
          </div>
          <MoreButton href={lab.href}>研究と事例を見る</MoreButton>
        </section>
      </Band>

      <Band>
        <section aria-labelledby="community" className="flex flex-col gap-12">
          <SectionHeading id="community" title={community.label} sub={community.title} lead={community.lead} />
          <NodeDiagram />
          <MoreButton href={community.href}>メンバーを見る</MoreButton>
        </section>
      </Band>
    </>
  )
}
