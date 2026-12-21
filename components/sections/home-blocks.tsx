import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { caseOrigins, cases, type CaseOrigin } from '@/lib/content'
import { NoOrphan } from '@/components/site/ui-parts'
import { cn } from '@/lib/utils'

export const originTone: Record<CaseOrigin, string> = {
  economic: 'bg-secondary text-secondary-foreground',
  social: 'bg-accent text-accent-foreground',
}

export function OriginTag({ origin, className }: { origin: CaseOrigin; className?: string }) {
  return (
    <span className={cn('w-fit px-2 py-0.5 text-xs font-bold', originTone[origin], className)}>
      {caseOrigins[origin].label}
    </span>
  )
}

export function CasePickup({ ids }: { ids: string[] }) {
  const items = ids.map((id) => cases.find((c) => c.id === id)).filter((c) => c !== undefined)
  return (
    <ul className="grid gap-5 md:grid-cols-3 md:gap-6">
      {items.map((c) => (
        <li key={c.id} className="flex">
          <Link href={`/lab/cases/${c.id}`} className="group card-interactive flex w-full flex-col border bg-background">
            <div className="aspect-[16/10] overflow-hidden bg-muted">
              <img
                src={c.image || '/placeholder.svg'}
                alt=""
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <OriginTag origin={c.origin} />
              <p className="text-xs text-muted-foreground">{c.client}</p>
              <p className="line-clamp-3 leading-relaxed font-bold group-hover:text-primary">
                <NoOrphan>{c.title}</NoOrphan>
              </p>
              <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-bold text-primary">
                事例を読む
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
