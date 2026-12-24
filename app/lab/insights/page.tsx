import type { Metadata } from 'next'
import { getChild, getSection } from '@/lib/sitemap'
import { SubpageShell } from '@/components/site/page-shells'
import { InsightsList, WellbeingLabSection } from '@/components/sections/insights-block'

const section = getSection('lab')
const child = getChild(section, 'insights')!

export const metadata: Metadata = {
  title: `${child.label} | Insights | 株式会社NODE`,
  description: child.summary,
}

export default function InsightsPage() {
  return (
    <SubpageShell section={section} current={child}>
      <InsightsList featured excludeKinds={['対談']} />
      <WellbeingLabSection />
    </SubpageShell>
  )
}
