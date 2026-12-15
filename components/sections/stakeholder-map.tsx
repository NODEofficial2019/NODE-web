'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ChevronRight } from 'lucide-react'
import { cases, domains, kpiValues, stakeholderIssues, stakeholderLayers, type KpiValueId } from '@/lib/content'
import { cn } from '@/lib/utils'

type LayerId = (typeof stakeholderLayers)[number]['id']

const kpiTone: Record<KpiValueId, string> = {
  economic: 'bg-foreground text-background',
  customer: 'bg-primary text-primary-foreground',
  employee: 'bg-accent text-accent-foreground',
}

function Connector() {
  return (
    <div className="flex items-center justify-center text-primary" aria-hidden="true">
      <ArrowDown className="size-5 md:hidden" />
      <ArrowRight className="hidden size-5 md:block" />
    </div>
  )
}

export function StakeholderMap() {
  const [layer, setLayer] = useState<LayerId>('executive')
  const issues = stakeholderIssues.filter((i) => i.layer === layer)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-bold">あなたの立場を選ぶと、よくある悩みと、効く支援領域・KPIがわかります</p>
        <div role="group" aria-label="立場を選ぶ" className="grid gap-2 sm:grid-cols-3">
          {stakeholderLayers.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={layer === l.id}
              onClick={() => setLayer(l.id)}
              className={cn(
                'flex flex-col items-start gap-0.5 border px-4 py-3 text-left transition-colors',
                layer === l.id ? 'border-primary bg-primary text-primary-foreground' : 'bg-background hover:border-primary',
              )}
            >
              <span className="font-bold">{l.label}</span>
              <span className={cn('text-xs', layer === l.id ? 'opacity-90' : 'text-muted-foreground')}>{l.sub}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="hidden grid-cols-[1fr_2rem_1fr_2rem_1fr] px-5 text-xs font-bold text-muted-foreground md:grid" aria-hidden="true">
        <span>よくある悩み</span>
        <span />
        <span>効く支援領域</span>
        <span />
        <span>設計するKPI（3つの価値）</span>
      </div>

      <ul className="flex flex-col gap-4" aria-live="polite">
        {issues.map((item) => {
          const relatedCase = cases.find((c) => c.id === item.caseId)
          return (
            <li key={item.issue} className="flex flex-col gap-5 border bg-background p-5">
              <div className="grid gap-3 md:grid-cols-[1fr_2rem_1fr_2rem_1fr] md:items-center">
                <p className="bg-muted p-4 text-sm leading-relaxed font-bold">{`「${item.issue}」`}</p>
                <Connector />
                <ul className="flex flex-col gap-2" aria-label="効く支援領域">
                  {item.domains.map((id) => {
                    const d = domains.find((x) => x.id === id)!
                    return (
                      <li key={id} className="flex items-baseline gap-2 border border-primary px-3 py-2 text-sm">
                        <span className="text-xs font-bold text-primary">{`領域${id}`}</span>
                        <span className="font-bold">{d.title}</span>
                      </li>
                    )
                  })}
                </ul>
                <Connector />
                <ul className="flex flex-col gap-2" aria-label="設計するKPI">
                  {item.kpis.map((k) => {
                    const v = kpiValues.find((x) => x.id === k.value)!
                    return (
                      <li key={k.value + k.metric} className={cn('flex items-baseline gap-2 px-3 py-2 text-sm', kpiTone[k.value])}>
                        <span className="text-xs font-bold opacity-80">{v.title}</span>
                        <span className="font-bold">{k.metric}</span>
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

      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground" aria-label="KPIの凡例">
        {kpiValues.map((v) => (
          <li key={v.id} className="flex items-center gap-2">
            <span className={cn('size-3', kpiTone[v.id as KpiValueId])} aria-hidden="true" />
            {`${v.title}：${v.metrics.join('・')}`}
          </li>
        ))}
      </ul>
    </div>
  )
}
