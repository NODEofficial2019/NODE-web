import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getChild, getSection } from '@/lib/sitemap'
import { SubpageShell } from '@/components/site/page-shells'
import { JasonReportFeature, ReportsContent } from '@/components/sections/insights-block'

const section = getSection('lab')

const contents: Record<string, () => React.ReactNode> = {
  reports: ReportsContent,
  jason: () => <JasonReportFeature full />,
}

export function generateStaticParams() {
  return Object.keys(contents).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const child = getChild(section, `insights/${slug}`)
  return { title: `${child?.label ?? 'Insights'} | Insights | 株式会社NODE`, description: child?.summary }
}

export default async function InsightsSubpage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const child = getChild(section, `insights/${slug}`)
  const Content = contents[slug]
  if (!child || !Content) notFound()

  return (
    <SubpageShell section={section} current={child}>
      <Content />
    </SubpageShell>
  )
}
