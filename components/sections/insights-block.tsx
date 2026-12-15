import { ArrowUpRight } from 'lucide-react'
import { insights, wellbeingLab } from '@/lib/content'
import { cn } from '@/lib/utils'

export function InsightsList({ limit, featured = false }: { limit?: number; featured?: boolean }) {
  const items = limit ? insights.slice(0, limit) : insights
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => {
        const isFeatured = featured && i === 0
        return (
          <li key={item.title} className={cn(isFeatured && 'sm:col-span-2 lg:col-span-4')}>
            <article className={cn('flex flex-col gap-3', isFeatured && 'gap-6 border-b pb-10 md:flex-row')}>
              <div className={cn('aspect-[4/3] overflow-hidden bg-muted', isFeatured && 'md:w-1/2 md:shrink-0')}>
                <img src={item.image || '/placeholder.svg'} alt="" className="size-full object-cover" />
              </div>
              <div className="flex flex-col gap-2">
                <p className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="bg-primary px-2 py-0.5 font-bold text-primary-foreground">{item.kind}</span>
                  <span className="font-bold text-primary">{item.theme}</span>
                </p>
                <h3 className={cn('leading-relaxed font-bold text-pretty', isFeatured ? 'text-xl md:text-2xl' : 'text-sm')}>
                  {item.title}
                </h3>
                <p className={cn('leading-relaxed text-muted-foreground', isFeatured ? 'text-sm' : 'line-clamp-3 text-xs')}>
                  {item.summary}
                </p>
                {item.date && <time className="text-xs text-muted-foreground">{item.date}</time>}
              </div>
            </article>
          </li>
        )
      })}
    </ul>
  )
}

export function WellbeingLabSection() {
  return (
    <section aria-labelledby="wellbeing-lab" className="grid gap-px bg-border md:grid-cols-[2fr_3fr]">
      <div className="flex flex-col justify-between gap-6 bg-primary p-6 text-primary-foreground md:p-8">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold opacity-80">先行研究のメディア・取り組み</span>
          <h2 id="wellbeing-lab" className="text-2xl font-bold md:text-3xl">
            {wellbeingLab.name}
          </h2>
          <span className="text-sm">{wellbeingLab.ja}</span>
        </div>
        <p className="text-lg leading-relaxed font-bold text-balance">{wellbeingLab.question}</p>
      </div>
      <div className="flex flex-col gap-5 bg-background p-6 md:p-8">
        <p className="leading-relaxed">{wellbeingLab.body}</p>
        <ul className="flex flex-col gap-2">
          {wellbeingLab.points.map((p) => (
            <li key={p} className="border-b pb-2 text-sm font-bold">
              {p}
            </li>
          ))}
        </ul>
        <a
          href={wellbeingLab.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 w-full max-w-80 items-center justify-between gap-2 bg-secondary px-5 text-sm font-bold text-secondary-foreground transition-opacity hover:opacity-80"
        >
          {`${wellbeingLab.name}のサイトへ`}
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">（外部サイト・新しいタブで開きます）</span>
        </a>
      </div>
    </section>
  )
}
