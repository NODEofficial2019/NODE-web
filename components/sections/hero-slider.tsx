'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { cases, heroCaseIds } from '@/lib/content'
import { cn } from '@/lib/utils'

const slides = heroCaseIds.map((id) => cases.find((c) => c.id === id)).filter((c) => c !== undefined)

export function HeroSlider() {
  const [index, setIndex] = useState(0)
  const count = slides.length

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 7000)
    return () => clearInterval(id)
  }, [count, index])

  const go = (next: number) => setIndex((next + count) % count)

  return (
    <section aria-roledescription="carousel" aria-label="共感価値経営の実践事例" className="relative">
      <div className="relative grid w-full overflow-hidden bg-hero">
        {slides.map((c, i) => (
          <Link
            key={c.id}
            href={`/lab/cases/${c.id}`}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            className={cn(
              'group col-start-1 row-start-1 grid transition-opacity duration-700 md:aspect-[1440/525] md:grid-cols-[1.35fr_1fr]',
              i === index ? 'opacity-100' : 'pointer-events-none opacity-0',
            )}
          >
            <div className="relative aspect-[16/9] overflow-hidden md:aspect-auto">
              <img src={c.image || '/placeholder.svg'} alt="" className="absolute inset-0 size-full object-cover" />
            </div>
            <div className="flex flex-col justify-center gap-4 px-6 py-8 text-hero-foreground md:gap-5 md:px-10 lg:px-14">
              <p className="text-xs font-bold tracking-widest opacity-80">{`CASE｜共感価値経営の実践`}</p>
              <div className="flex flex-col gap-2">
                <p className="text-xs opacity-80 md:text-sm">{c.client}</p>
                <h2 className="text-xl leading-snug font-bold text-pretty md:text-2xl lg:text-3xl">{c.title}</h2>
              </div>
              <p className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                <span className="sr-only">共感でつながった関係者：</span>
                {c.empathy.parties.map((p, j) => (
                  <span key={p} className="flex items-center gap-1.5">
                    {j > 0 && (
                      <span aria-hidden="true" className="opacity-60">
                        {'⇄'}
                      </span>
                    )}
                    <span className="border border-hero-foreground/50 px-1.5 py-0.5">{p}</span>
                  </span>
                ))}
              </p>
              <p className="hidden border-l-2 border-hero-foreground/60 pl-3 text-sm leading-relaxed lg:block">
                <span className="block text-xs opacity-80">創出した事業・サービス</span>
                {c.created}
              </p>
              <span className="flex items-center gap-2 text-sm font-bold">
                事例を読む
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="前のスライド"
          className="absolute top-1/2 left-4 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:flex"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="次のスライド"
          className="absolute top-1/2 right-4 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:flex"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
      <div className="mx-auto flex w-full max-w-5xl gap-2 px-5 pt-4 md:gap-4 md:px-8">
        {slides.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => go(i)}
            aria-label={`スライド ${i + 1}：${c.client}`}
            aria-current={i === index}
            className={cn(
              'flex min-h-11 flex-1 flex-col items-start gap-2 text-left text-xs transition-colors',
              i === index ? 'font-bold text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <span className={cn('h-1 w-full transition-colors', i === index ? 'bg-primary' : 'bg-border')} aria-hidden="true" />
            <span className="hidden truncate sm:block sm:w-full">{c.client}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
