'use client'

import { useState } from 'react'
import Link from 'next/link'
import { caseTags, cases } from '@/lib/content'
import { cn } from '@/lib/utils'

export function CasesExplorer({
  limit,
  showFilter = true,
  initialTag = null,
}: {
  limit?: number
  showFilter?: boolean
  initialTag?: string | null
}) {
  const [tag, setTag] = useState<string | null>(initialTag)
  const filtered = cases.filter((c) => !tag || c.tags.includes(tag))
  const visible = limit ? filtered.slice(0, limit) : filtered

  return (
    <div className="flex flex-col gap-8">
      {showFilter && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="領域タグで絞り込む">
          {[null, ...caseTags].map((t) => (
            <button
              key={t ?? 'all'}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(t)}
              className={cn(
                'border px-3 py-1.5 text-sm transition-colors',
                tag === t ? 'border-primary bg-primary text-primary-foreground' : 'hover:border-primary hover:text-primary',
              )}
            >
              {t ? `#${t}` : 'すべて'}
            </button>
          ))}
        </div>
      )}

      <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3" aria-live="polite">
        {visible.map((c) => (
          <li key={c.id}>
            <Link href={`/lab/cases/${c.id}`} className="group flex flex-col gap-3">
              <div className="aspect-[3/2] overflow-hidden bg-muted">
                <img
                  src={c.image || '/placeholder.svg'}
                  alt=""
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm leading-relaxed text-primary group-hover:underline">{c.title}</p>
                <p className="text-xs leading-relaxed">{c.client}</p>
                <ul className="flex flex-wrap gap-x-2 gap-y-0.5 pt-1">
                  {c.tags.map((t) => (
                    <li key={t} className="text-xs text-muted-foreground">{`#${t}`}</li>
                  ))}
                </ul>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {visible.length === 0 && <p className="text-sm text-muted-foreground">該当する事例はまだありません。</p>}
    </div>
  )
}
