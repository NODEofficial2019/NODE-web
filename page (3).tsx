import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getChild, getSection } from '@/lib/sitemap'
import { SubpageShell } from '@/components/site/page-shells'
import { MemberList, WellLivingContent } from '@/components/sections/community-blocks'

const section = getSection('community')

const contents: Record<string, () => React.ReactNode> = {
  advisors: () => <MemberList groupId="advisors" />,
  partners: () => <MemberList groupId="partners" />,
  'social-entrepreneurs': WellLivingContent,
  consultants: () => <MemberList groupId="consultants" />,
}

export function generateStaticParams() {
  return section.children.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const child = getChild(section, slug)
  return { title: `${child?.label ?? section.label} | ${section.label} | 株式会社NODE`, description: child?.summary }
}

export default async function CommunitySubpage({ params }: { params: Promise<{ slug: string }> }) {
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
