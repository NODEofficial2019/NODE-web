'use client'

import { NoOrphan } from '@/components/site/ui-parts'
import { useState } from 'react'
import { kpiValues } from '@/lib/content'
import { cn } from '@/lib/utils'

export function KpiView() {
  const [mode, setMode] = useState<'legacy' | 'three'>('three')

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="指標の見方を切り替える" className="flex rounded-sm border bg-background p-1">
          {[
            { id: 'legacy', label: '従来の指標だけで見る' },
            { id: 'three', label: '3つの価値で見る' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => setMode(m.id as 'legacy' | 'three')}
              className={cn(
                'rounded-sm px-4 py-2 text-sm font-bold transition-colors',
                mode === m.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground',
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="grid gap-4 md:grid-cols-3" aria-live="polite">
        {kpiValues.map((v) => {
          const hidden = mode === 'legacy' && v.id !== 'economic'
          return (
            <li
              key={v.id}
              className={cn(
                'relative flex flex-col gap-5 overflow-hidden rounded-sm border bg-background p-6 transition-all',
                hidden && 'bg-muted',
              )}
            >
              <div className={cn('flex flex-col gap-5 transition-opacity', hidden && 'opacity-20 blur-[2px]')}>
                <h3 className="text-lg font-bold">{v.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {v.metrics.map((m) => (
                    <li key={m} className="rounded-sm bg-muted px-2 py-1 text-xs font-bold">
                      {m}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-muted-foreground">スコア例</span>
                    <span className="text-2xl font-bold text-primary">{v.sample}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-sm bg-muted">
                    <div className="h-full rounded-sm bg-primary" style={{ width: `${v.sample}%` }} />
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground"><NoOrphan>{v.question}</NoOrphan></p>
              </div>
              {hidden && (
                <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                  <p className="text-sm font-bold">{`${v.title}は、見えていない`}</p>
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <p className="rounded-sm bg-foreground p-6 text-sm leading-relaxed text-background">
        {mode === 'legacy'
          ? '売上や利益だけを見ていると、お客さまとの関係づくりや社員のやりがいへの投資は「コスト」にしか見えません。将来の成長の兆しも、衰えの兆しも、数字に表れたときには手遅れになりがちです。'
          : '顧客価値（NPS・ウェルビーイング実感）と従業員価値（eNPS・やりがい）を経済価値と並べて見ることで、共感への投資が将来の収益につながる道筋を、経営として説明し、判断できるようになります。'}
      </p>
    </div>
  )
}
