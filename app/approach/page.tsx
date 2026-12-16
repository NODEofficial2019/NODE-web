import type { Metadata } from 'next'
import { getSection } from '@/lib/sitemap'
import { SectionIndex } from '@/components/site/page-shells'
import { CxConnectContent } from '@/components/sections/approach-blocks'

const section = getSection('approach')

export const metadata: Metadata = {
  title: `${section.label} ― ${section.ja} | 株式会社NODE`,
  description: section.lead,
}

export default function ApproachIndex() {
  return (
    <SectionIndex section={section} foundationLast>
      <div className="flex flex-col gap-10">
        <CxConnectContent />
      </div>
    </SectionIndex>
  )
}
