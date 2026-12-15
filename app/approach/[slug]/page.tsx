import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getChild, getSection } from '@/lib/sitemap'
import { SubpageShell } from '@/components/site/page-shells'
import { DomainMatcher } from '@/components/sections/domain-matcher'
import { KpiView } from '@/components/sections/kpi-view'
import { ProcessStepper } from '@/components/sections/process-stepper'
import {
  CxConnectContent,
  CxExContent,
  DiscussionContent,
  OpenCommunityContent,
  PackageContent,
  StrengthsContent,
} from '@/components/sections/approach-blocks'

const section = getSection('approach')

const contents: Record<string, () => React.ReactNode> = {
  'cx-connect': CxConnectContent,
  strengths: StrengthsContent,
  'open-community': OpenCommunityContent,
  domains: DomainMatcher,
  kpi: KpiView,
  process: ProcessStepper,
  discussion: DiscussionContent,
  'cx-ex': CxExContent,
  package: PackageContent,
}

export function generateStaticParams() {
  return section.children.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const child = getChild(section, slug)
  return { title: `${child?.label ?? section.label} | ${section.label} | 株式会社NODE`, description: child?.summary }
}

export default async function ApproachSubpage({ params }: { params: Promise<{ slug: string }> }) {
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
