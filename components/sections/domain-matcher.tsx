'use client'

import { useState } from 'react'
import { blockages, domains } from '@/lib/content'
import { cn } from '@/lib/utils'

export function DomainMatcher() {
  const [selected, setSelected] = useState<number | null>(null)
  const highlighted = selected === null ? null : blockages[selected].domains

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-bold">いま抱えている経営・事業の悩みを選ぶと、効く支援領域がわかります</p>
        <ul className="flex flex-wrap gap-2">
          {blockages.map((b, i) => (
            <li key={b.text}>
              <button
                type="button"
                aria-pressed={selected === i}
                onClick={() => setSelected(selected === i ? null : i)}
                className={cn(
                  'rounded-sm border px-4 py-2 text-left text-sm transition-colors',
                  selected === i
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'bg-background hover:border-accent',
                )}
              >
                {b.text}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
        {domains.map((d) => {
          const on = highlighted?.includes(d.id)
          const dim = highlighted !== null && !on
          return (
            <li
              key={d.id}
              className={cn(
                'flex flex-col gap-3 rounded-sm border bg-background p-6 transition-all',
                on && 'border-primary shadow-md ring-1 ring-primary',
                dim && 'opacity-40',
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-primary">{`0${d.id}`}</span>
                {on && (
                  <span className="rounded-sm bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
                    効く領域
                  </span>
                )}
              </div>
              <h3 className="leading-snug font-bold text-balance">{d.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{d.desc}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
