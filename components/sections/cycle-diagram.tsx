'use client'

import { useEffect, useState } from 'react'
import { cycleSteps } from '@/lib/content'
import { cn } from '@/lib/utils'

const positions = [
  'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2',
  'top-1/2 right-0 translate-x-1/2 -translate-y-1/2',
  'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
  'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2',
]

export function CycleDiagram() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActive((a) => (a + 1) % cycleSteps.length), 3500)
    return () => clearInterval(id)
  }, [paused])

  const select = (i: number) => {
    setActive(i)
    setPaused(true)
  }

  const circumference = 2 * Math.PI * 45
  const segment = circumference / 4

  return (
    <div className="grid items-center gap-14 lg:grid-cols-2">
      <div className="relative mx-auto aspect-square w-full max-w-md p-10 md:p-14">
        <div className="relative size-full">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-[135deg]" aria-hidden="true">
            <circle cx="50" cy="50" r="45" fill="none" className="stroke-border" strokeWidth="1.5" />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              className="stroke-accent transition-all duration-700"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={`${segment} ${circumference}`}
              strokeDashoffset={-segment * active}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-center">
            <span className="text-xs tracking-wider text-muted-foreground uppercase">Empathy Economy</span>
            <span className="text-lg font-bold text-primary md:text-xl">共感価値経済圏</span>
          </div>

          {cycleSteps.map((step, i) => (
            <button
              key={step.title}
              type="button"
              onClick={() => select(i)}
              aria-pressed={active === i}
              className={cn(
                'absolute flex w-24 flex-col items-center gap-0.5 rounded-sm border px-2 py-2 text-center transition-all md:w-28',
                positions[i],
                active === i
                  ? 'scale-105 border-primary bg-primary text-primary-foreground shadow-lg'
                  : 'bg-background hover:border-primary',
              )}
            >
              <span className={cn('text-xs', active === i ? 'opacity-80' : 'text-muted-foreground')}>
                {`${i + 1}. ${step.short}`}
              </span>
              <span className="text-sm leading-tight font-bold">{step.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-6" aria-live="polite">
        <ol className="flex flex-col">
          {cycleSteps.map((step, i) => (
            <li key={step.title} className="border-l-2 border-border">
              <button
                type="button"
                onClick={() => select(i)}
                className={cn(
                  '-ml-0.5 flex w-full flex-col gap-1 border-l-2 py-3 pl-5 text-left transition-colors',
                  active === i ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100',
                )}
              >
                <span className="font-bold">{`${i + 1}. ${step.title}`}</span>
                {active === i && <span className="text-sm leading-relaxed text-muted-foreground">{step.desc}</span>}
              </button>
            </li>
          ))}
        </ol>
        <p className="text-sm leading-relaxed">
          成果を人に再投資することで、社員の熱量とお客さまの共感はさらに強くなる。社会価値と経済価値を対立させず、
          <strong className="text-primary">循環として両立させる</strong>のが共感価値経済圏の考え方です。
        </p>
      </div>
    </div>
  )
}
