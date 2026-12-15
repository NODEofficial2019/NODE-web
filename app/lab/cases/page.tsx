import type { Metadata } from 'next'
import { getChild, getSection } from '@/lib/sitemap'
import { SubpageShell } from '@/components/site/page-shells'
import { CasesExplorer } from '@/components/sections/cases-explorer'
import { caseTags } from '@/lib/content'

const section = getSection('lab')
const child = getChild(section, 'cases')!

export const metadata: Metadata = {
  title: `${child.label} | Cases | 株式会社NODE`,
  description: child.summary,
}

export default async function CasesPage({ searchParams }: { searchParams: Promise<{ tag?: string | string[] }> }) {
  const { tag } = await searchParams
  const initialTag = typeof tag === 'string' && caseTags.includes(tag) ? tag : null

  return (
    <SubpageShell section={section} current={child}>
      <CasesExplorer key={initialTag ?? 'all'} initialTag={initialTag} />
    </SubpageShell>
  )
}
