'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { heroSlides } from '@/lib/content'
import { cn } from '@/lib/utils'

export function HeroSlider() {
  const [index, setIndex] = useState(0)
  const count = heroSlides.length

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6000)
    return () => clearInterval(id)
  }, [count, index])

  const go = (next: number) => setIndex((next + count) % count)

  return (
    <section aria-roledescription="carousel" aria-label="特集" className="relative">
      <div className="relative aspect-[1440/525] w-full overflow-hidden bg-muted">
        {heroSlides.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src || '/placeholder.svg'}
            alt={slide.alt}
            aria-hidden={i !== index}
            className={cn(
              'absolute inset-0 size-full object-cover transition-opacity duration-700',
              i === index ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="前のスライド"
          className="absolute top-1/2 left-3 flex size-5 -translate-y-1/2 items-center justify-center rounded-full bg-foreground/60 text-background"
        >
          <ChevronLeft className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="次のスライド"
          className="absolute top-1/2 right-3 flex size-5 -translate-y-1/2 items-center justify-center rounded-full bg-foreground/60 text-background"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="flex justify-center gap-5 py-3">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`スライド ${i + 1}`}
            aria-current={i === index}
            className={cn('size-1.5 rounded-full', i === index ? 'bg-foreground' : 'bg-border')}
          />
        ))}
      </div>
    </section>
  )
}
