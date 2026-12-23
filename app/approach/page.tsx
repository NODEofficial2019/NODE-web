import type { Metadata } from 'next'
import { getSection } from '@/lib/sitemap'
import { SectionIndex } from '@/components/site/page-shells'
import { ApproachIntro } from '@/components/sections/approach-pages'

const section = getSection('approach')

export const metadata: Metadata = {
  title: `${section.label} ― ${section.ja} | 株式会社NODE`,
  description: section.lead,
}

export default function ApproachIndex() {
  return (
    <SectionIndex section={section}>
      <ApproachIntro />
    </SectionIndex>
  )
}
