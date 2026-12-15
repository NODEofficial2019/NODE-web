import type { Metadata } from 'next'
import { getSection } from '@/lib/sitemap'
import { SectionIndex } from '@/components/site/page-shells'
import { CommunityContent } from '@/components/sections/community-blocks'

const section = getSection('community')

export const metadata: Metadata = {
  title: `${section.label} ― ${section.ja} | 株式会社NODE`,
  description: section.lead,
}

export default function CommunityIndex() {
  return (
    <SectionIndex section={section} hideCards>
      <CommunityContent />
    </SectionIndex>
  )
}
