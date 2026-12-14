import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cases } from '@/lib/content'
import { getChild, getSection } from '@/lib/sitemap'
import { SubpageShell } from '@/components/site/page-shells'
import { CaseDetail } from '@/components/sections/case-detail'

const section = getSection('lab')
const child = getChild(section, 'cases')!

export function generateStaticParams() {
  return cases.map((c) => ({ id: c.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const item = cases.find((c) => c.id === id)
  return { title: `${item?.title ?? '事例詳細'} | Cases | 株式会社NODE`, description: item?.background }
}

export default async function CaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const item = cases.find((c) => c.id === id)
  if (!item) notFound()

  return (
    <SubpageShell
      section={section}
      current={child}
      title={item.title}
      lead={`${item.client}｜事例詳細（共通の型：背景・課題 → アプローチ → 変化・成果・学び）`}
    >
      <CaseDetail item={item} />
    </SubpageShell>
  )
}
