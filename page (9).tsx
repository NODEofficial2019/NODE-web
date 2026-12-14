import type { Metadata } from 'next'
import { getSection } from '@/lib/sitemap'
import { SectionIndex } from '@/components/site/page-shells'

const section = getSection('lab')

export const metadata: Metadata = {
  title: `${section.label} ― ${section.ja} | 株式会社NODE`,
  description: section.lead,
}

export default function LabIndex() {
  return <SectionIndex section={section} />
}
