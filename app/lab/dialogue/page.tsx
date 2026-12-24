import type { Metadata } from 'next'
import { getChild, getSection } from '@/lib/sitemap'
import { SubpageShell } from '@/components/site/page-shells'
import { InsightsList } from '@/components/sections/insights-block'

const section = getSection('lab')
const child = getChild(section, 'dialogue')!

const dialogueTypes = [
  { title: '有識者対談', body: '共感価値経営の考え方を、有識者と語り合います。' },
  { title: '支援企業対談', body: '実装の現場で何が起きたのかを、支援企業と振り返ります。' },
]

export const metadata: Metadata = {
  title: `${child.label} | Dialogue | 株式会社NODE`,
  description: child.summary,
}

export default function DialoguePage() {
  return (
    <SubpageShell section={section} current={child}>
      <ul className="grid gap-4 md:grid-cols-2">
        {dialogueTypes.map((type) => (
          <li key={type.title} className="flex flex-col gap-2 bg-muted p-5">
            <h2 className="font-bold text-primary">{type.title}</h2>
            <p className="text-sm leading-relaxed">{type.body}</p>
          </li>
        ))}
      </ul>
      <InsightsList featured kinds={['対談']} />
    </SubpageShell>
  )
}
