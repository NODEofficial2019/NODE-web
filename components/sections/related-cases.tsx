import { NoOrphan } from '@/components/site/ui-parts'
import Link from 'next/link'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { cases, type ThemeId } from '@/lib/content'
import { cn } from '@/lib/utils'

export function casesHref(filter: { theme?: ThemeId; domain?: number } = {}) {
  const params = new URLSearchParams()
  if (filter.theme) params.set('theme', filter.theme)
  if (filter.domain) params.set('domain', String(filter.domain))
  const query = params.toString()
  return query ? `/lab/cases?${query}` : '/lab/cases'
}

function findCases(ids: string[]) {
  return ids.map((id) => cases.find((c) => c.id === id)).filter((c) => c !== undefined)
}

export function CaseLinks({ ids, className }: { ids: string[]; className?: string }) {
  const items = findCases(ids)
  if (items.length === 0) return null
  return (
    <ul className={cn('flex flex-wrap gap-2', className)} aria-label="関連事例">
      {items.map((c) => (
        <li key={c.id}>
          <Link
            href={`/lab/cases/${c.id}`}
            className="flex items-center gap-1 border bg-background px-2.5 py-1 text-xs transition-colors hover:border-primary hover:text-primary"
          >
            <span className="sr-only">関連事例：</span>
            {c.client}
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function FilteredCasesLink({
  theme,
  domain,
  label,
}: {
  theme?: ThemeId
  domain?: number
  label: string
}) {
  return (
    <Link
      href={casesHref({ theme, domain })}
      className="inline-flex w-fit items-center gap-1 text-xs font-bold text-primary hover:underline"
    >
      {label}
      <ChevronRight className="size-3.5" aria-hidden="true" />
    </Link>
  )
}

export function RelatedCaseCards({ ids, title = '関連事例' }: { ids: string[]; title?: string }) {
  const items = findCases(ids)
  if (items.length === 0) return null
  return (
    <section aria-label={title} className="flex flex-col gap-4">
      <p className="text-sm font-bold">{title}</p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c) => (
          <li key={c.id}>
            <Link href={`/lab/cases/${c.id}`} className="group flex h-full gap-4 border p-3 transition-colors hover:border-primary">
              <img src={c.image || '/placeholder.svg'} alt="" className="aspect-square w-20 shrink-0 object-cover" />
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">{c.client}</span>
                <span className="line-clamp-3 text-sm leading-relaxed font-bold group-hover:text-primary"><NoOrphan>{c.title}</NoOrphan></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
