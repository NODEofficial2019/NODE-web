'use client'

import { NoOrphan } from '@/components/site/ui-parts'
import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { processPhases, processStages } from '@/lib/content'
import { cn } from '@/lib/utils'

export function ProcessStepper() {
  const [index, setIndex] = useState(0)
  const phase = processPhases[index]

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-3 gap-2">
        {processStages.map((stage) => {
          const isCurrent = phase.stage === stage.id
          const firstIndex = processPhases.findIndex((p) => p.stage === stage.id)
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setIndex(firstIndex)}
              aria-current={isCurrent ? 'step' : undefined}
              className={cn(
                'flex flex-col items-start gap-0.5 border-t-4 pt-3 text-left transition-colors',
                isCurrent ? 'border-accent' : 'border-border hover:border-accent/50',
              )}
            >
              <span className="text-xs tracking-widest text-muted-foreground uppercase">{stage.en}</span>
              <span className={cn('text-xl font-bold md:text-2xl', isCurrent && 'text-accent')}>{stage.label}</span>
            </button>
          )
        })}
      </div>

      <ol className="flex flex-wrap gap-2" aria-label="フェーズ">
        {processPhases.map((p, i) => (
          <li key={p.title}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-current={i === index ? 'step' : undefined}
              className={cn(
                'rounded-sm border px-4 py-2 text-sm transition-colors',
                i === index ? 'border-primary bg-primary text-primary-foreground' : 'bg-background hover:border-primary',
              )}
            >
              {`Phase ${i + 1}. ${p.title}`}
            </button>
          </li>
        ))}
      </ol>

      <div className="grid gap-6 rounded-sm border bg-background p-6 md:grid-cols-2 md:p-8" aria-live="polite">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">NODEがすること</p>
          <p className="prose-width leading-8"><NoOrphan>{phase.node}</NoOrphan></p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold tracking-widest text-accent uppercase">クライアントの状態</p>
          <p className="prose-width leading-8"><NoOrphan>{phase.client}</NoOrphan></p>
        </div>
        {phase.topics && (
          <div className="flex flex-col gap-2 md:col-span-2">
            <p className="text-xs font-bold text-primary">たとえば、こんな論点から</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {phase.topics.map((t) => (
                <li key={t} className="bg-muted px-4 py-3 text-sm leading-relaxed font-bold">
                  {`「${t}」`}
                </li>
              ))}
            </ul>
          </div>
        )}
        {phase.trial && (
          <p className="prose-width text-sm leading-relaxed md:col-span-2">
            <span className="mr-2 text-xs font-bold text-primary">小さく始めるなら</span>
            {phase.trial}
          </p>
        )}
        <div className="flex flex-col gap-2 md:col-span-2">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-primary">{`NODEの主導 ${phase.lead}%`}</span>
            <span className="text-accent">{`クライアントの自走 ${100 - phase.lead}%`}</span>
          </div>
          <div className="flex h-3 overflow-hidden rounded-sm bg-accent">
            <div className="h-full bg-primary transition-all duration-500" style={{ width: `${phase.lead}%` }} />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="flex items-center gap-2 text-sm font-bold disabled:opacity-30"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          前へ
        </button>
        <span className="text-sm text-muted-foreground">{`${index + 1} / ${processPhases.length}`}</span>
        <button
          type="button"
          onClick={() => setIndex((i) => Math.min(processPhases.length - 1, i + 1))}
          disabled={index === processPhases.length - 1}
          className="flex items-center gap-2 text-sm font-bold disabled:opacity-30"
        >
          次へ
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
