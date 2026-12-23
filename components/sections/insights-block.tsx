import { NoOrphan } from '@/components/site/ui-parts'
import { Barlow_Condensed } from 'next/font/google'
import { ArrowUpRight } from 'lucide-react'
import { insights, wellbeingLab } from '@/lib/content'
import { cn } from '@/lib/utils'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--font-barlow-condensed',
})

export function InsightsList({
  limit,
  featured = false,
  kinds,
  excludeKinds,
}: {
  limit?: number
  featured?: boolean
  kinds?: string[]
  excludeKinds?: string[]
}) {
  const filtered = insights.filter(
    (item) => (!kinds || kinds.includes(item.kind)) && (!excludeKinds || !excludeKinds.includes(item.kind)),
  )
  const items = limit ? filtered.slice(0, limit) : filtered
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => {
        const isFeatured = featured && i === 0
        return (
          <li key={item.title} className={cn(isFeatured && 'sm:col-span-2 lg:col-span-4')}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group flex h-full flex-col gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
                isFeatured && 'gap-6 border-b pb-10 md:flex-row',
              )}
            >
              <div className={cn('aspect-[4/3] overflow-hidden bg-muted', isFeatured && 'md:w-1/2 md:shrink-0')}>
                <img
                  src={item.image || '/placeholder.svg'}
                  alt=""
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2.5">
                <p className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="bg-primary px-2 py-0.5 font-bold text-primary-foreground">{item.kind}</span>
                  <span className="font-bold text-primary">{item.theme}</span>
                </p>
                <h3
                  className={cn(
                    'leading-snug font-bold text-pretty underline-offset-4 group-hover:text-primary group-hover:underline',
                    isFeatured ? 'text-xl md:text-2xl' : 'line-clamp-3 text-base',
                  )}
                >
                  {item.title}
                  <ArrowUpRight className="ml-0.5 inline size-3.5 align-baseline" aria-hidden="true" />
                  <span className="sr-only">（NODE公式サイトの記事を新しいタブで開く）</span>
                </h3>
                <p className={cn('text-sm leading-6 text-muted-foreground', !isFeatured && 'line-clamp-3')}>
                  <NoOrphan>{item.summary}</NoOrphan>
                </p>
                {item.date && <time className="mt-auto pt-1 text-xs text-muted-foreground">{item.date}</time>}
              </div>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export function WellbeingLabSection() {
  return (
    <section
      aria-labelledby="wellbeing-lab"
      className={cn(barlowCondensed.variable, 'grid border border-wll-ink bg-wll-ground text-wll-ink md:grid-cols-[2fr_3fr]')}
    >
      <div className="flex flex-col justify-between gap-10 border-b border-wll-ink p-8 md:border-r md:border-b-0 md:p-10">
        <div className="flex flex-col gap-3">
          <div className="relative w-fit pt-3 pl-3">
            <span
              className="absolute top-0 left-0 h-7 w-16 rounded-full bg-linear-to-r from-wll-mark-from to-wll-mark-to"
              aria-hidden="true"
            />
            <h2 id="wellbeing-lab" className="relative font-condensed text-5xl leading-none font-light md:text-6xl">
              {wellbeingLab.name}
            </h2>
          </div>
          <p className="text-sm tracking-[0.3em]">{wellbeingLab.ja}</p>
        </div>
        <p className="text-base leading-loose tracking-[0.2em] text-pretty md:text-lg">
          {'より良く'}
          <span className="text-wll-accent">生きる</span>
          {'ために、社会価値と経済価値をどう折り合わせるか。'}
        </p>
      </div>

      <div className="flex flex-col gap-8 p-8 md:p-10">
        <div className="flex flex-col gap-3">
          <p className="font-condensed text-sm tracking-[0.2em] uppercase">About</p>
          <p className="text-sm leading-loose tracking-wider"><NoOrphan>{wellbeingLab.body}</NoOrphan></p>
        </div>
        <ul className="flex flex-col border-b border-wll-ink">
          {wellbeingLab.points.map((p) => (
            <li key={p.en} className="flex items-baseline gap-6 border-t border-wll-ink py-3">
              <span className="w-20 shrink-0 font-condensed text-base tracking-[0.15em] uppercase">{p.en}</span>
              <span className="text-sm tracking-wider text-wll-sub">
                <NoOrphan tail={4}>{p.ja}</NoOrphan>
              </span>
            </li>
          ))}
        </ul>
        <a
          href={wellbeingLab.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-12 w-full max-w-80 items-center justify-between border border-wll-ink px-6 font-condensed text-lg tracking-[0.15em] uppercase transition-colors hover:bg-wll-ink hover:text-wll-ground"
        >
          Visit the site
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-wll-mark-to" aria-hidden="true" />
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
          <span className="sr-only">{`${wellbeingLab.ja}のサイト（外部サイト・新しいタブで開きます）`}</span>
        </a>
      </div>
    </section>
  )
}
