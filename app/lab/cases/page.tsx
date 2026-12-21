import type { Metadata } from 'next'
import { getChild, getSection } from '@/lib/sitemap'
import { SubpageShell } from '@/components/site/page-shells'
import { CasesExplorer } from '@/components/sections/cases-explorer'

const section = getSection('lab')
const child = getChild(section, 'cases')!

export const metadata: Metadata = {
  title: `${child.label} | Cases | 株式会社NODE`,
  description: child.summary,
}

export default function CasesPage() {
  return (
    <SubpageShell section={section} current={child}>
      <CasesExplorer showFilter={false} />
    </SubpageShell>
  )
}
