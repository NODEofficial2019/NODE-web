'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ChevronRight } from 'lucide-react'
import { cases, domains, stakeholderIssues } from '@/lib/content'
import { cn } from '@/lib/utils'

function Connector() {
  return (
    <div className="flex items-center justify-center text-primary" aria-hidden="true">
      <ArrowDown className="size-5 md:hidden" />
      <ArrowRight className="hidden size-5 md:block" />
    </div>
  )
}

export function StakeholderMap() {
  const [selected, setSelected] = useState(0)
  const issues = [stakeholderIssues[selected]]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-bold">いま近い悩みを選ぶと、効く支援領域がわかります</p>
        <ul className="flex flex-wrap gap-2" aria-label="よくある悩み">
          {stakeholderIssues.map((item, i) => (
            <li key={item.issue}>
              <button
                type="button"
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
                className={cn(
                  'border px-4 py-2 text-left text-sm leading-relaxed transition-colors',
                  selected === i ? 'border-primary bg-primary text-primary-foreground' : 'bg-background hover:border-primary',
                )}
              >
                {item.issue}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="hidden grid-cols-[1fr_2rem_1.4fr] px-5 text-xs font-bold text-muted-foreground md:grid" aria-hidden="true">
        <span>よくある悩み</span>
        <span />
        <span>効く支援領域</span>
      </div>

      <ul className="flex flex-col gap-4" aria-live="polite">
        {issues.map((item) => {
          const relatedCase = cases.find((c) => c.id === item.caseId)
          return (
            <li key={item.issue} className="flex flex-col gap-5 border bg-background p-5">
              <div className="grid gap-3 md:grid-cols-[1fr_2rem_1.4fr] md:items-center">
                <p className="bg-muted p-4 text-sm leading-relaxed font-bold">{`「${item.issue}」`}</p>
                <Connector />
                <ul className="flex flex-col gap-2" aria-label="効く支援領域">
                  {item.domains.map((id) => {
                    const d = domains.find((x) => x.id === id)!
                    return (
                      <li key={id} className="flex flex-col gap-0.5 border border-primary px-4 py-3">
                        <span className="text-sm font-bold">{d.title}</span>
                        <span className="text-xs leading-relaxed text-muted-foreground">{d.catch}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div className="flex flex-col gap-3 border-t pt-4 md:flex-row md:items-start md:justify-between md:gap-8">
                <p className="text-sm leading-relaxed">
                  <span className="mr-2 font-bold text-primary">どう効くか</span>
                  {item.effect}
                </p>
                {relatedCase && (
                  <Link
                    href={`/lab/cases/${relatedCase.id}`}
                    className="flex shrink-0 items-center gap-1 text-sm font-bold text-primary hover:underline"
                  >
                    {`関連事例：${relatedCase.client}`}
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </li>
          )
        })}
      </ul>

    </div>
  )
}
