import type { Metadata } from 'next'
import { getChild, getSection } from '@/lib/sitemap'
import { SubpageShell } from '@/components/site/page-shells'
import { CasesExplorer } from '@/components/sections/cases-explorer'
import { TextLink } from '@/components/site/ui-parts'
import { domains, focusThemes, type ThemeId } from '@/lib/content'

const section = getSection('lab')
const child = getChild(section, 'cases')!

export const metadata: Metadata = {
  title: `${child.label} | Cases | 株式会社NODE`,
  description: child.summary,
}

type Search = { theme?: string | string[]; domain?: string | string[] }

export default async function CasesPage({ searchParams }: { searchParams: Promise<Search> }) {
  const { theme, domain } = await searchParams
  const initialTheme = focusThemes.find((t) => t.id === theme)?.id ?? null
  const initialDomain = domains.find((d) => String(d.id) === domain)?.id ?? null

  return (
    <SubpageShell section={section} current={child}>
      <CasesExplorer
        key={`${initialTheme}-${initialDomain}`}
        initialTheme={initialTheme as ThemeId | null}
        initialDomain={initialDomain}
      />
      <TextLink href="/approach/services">支援領域と注力テーマの掛け合わせを見る（Approach）</TextLink>
    </SubpageShell>
  )
}
