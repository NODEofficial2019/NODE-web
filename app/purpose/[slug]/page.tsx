import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getChild, getSection } from '@/lib/sitemap'
import { SubpageShell } from '@/components/site/page-shells'
import { CycleDiagram } from '@/components/sections/cycle-diagram'
import { OpenCommunityContent, PurposeContent } from '@/components/sections/approach-blocks'

const section = getSection('purpose')

const contents: Record<string, () => React.ReactNode> = {
  purpose: PurposeContent,
  'empathy-economy': CycleDiagram,
  'open-community': OpenCommunityContent,
}

export function generateStaticParams() {
  return section.children.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const child = getChild(section, slug)
  return { title: `${child?.label ?? section.label} | ${section.label} | 株式会社NODE`, description: child?.summary }
}

export default async function PurposeSubpage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const child = getChild(section, slug)
  const Content = contents[slug]
  if (!child || !Content) notFound()

  return (
    <SubpageShell section={section} current={child}>
      <Content />
    </SubpageShell>
  )
}
