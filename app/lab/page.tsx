import type { Metadata } from 'next'
import { getChild, getSection } from '@/lib/sitemap'
import { SectionIndex } from '@/components/site/page-shells'
import { CasesExplorer } from '@/components/sections/cases-explorer'
import { InsightsList, WellbeingLabSection } from '@/components/sections/insights-block'
import { MoreButton, SectionHeading } from '@/components/site/ui-parts'

const section = getSection('lab')
const casesPage = getChild(section, 'cases')!
const insightsPage = getChild(section, 'insights')!

export const metadata: Metadata = {
  title: `${section.label} ― ${section.ja} | 株式会社NODE`,
  description: section.lead,
}

export default function LabIndex() {
  return (
    <SectionIndex section={section} hideCards>
      <section aria-labelledby="lab-cases" className="flex flex-col gap-8">
        <SectionHeading id="lab-cases" title="Cases" sub="共感が生んだ事業・サービス" lead={casesPage.summary} />
        <CasesExplorer limit={3} showFilter={false} />
        <MoreButton href="/lab/cases">事例一覧を見る</MoreButton>
      </section>

      <section aria-labelledby="lab-insights" className="flex flex-col gap-8">
        <SectionHeading id="lab-insights" title="Insights" sub="共感価値研究" lead={insightsPage.summary} />
        <InsightsList limit={4} />
        <MoreButton href="/lab/insights">研究・レポートを見る</MoreButton>
      </section>

      <WellbeingLabSection />
    </SectionIndex>
  )
}
