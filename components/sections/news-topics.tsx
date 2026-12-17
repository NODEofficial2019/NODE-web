import { ArrowUpRight } from 'lucide-react'
import { newsCategories, newsIndexUrl, newsItems, type NewsCategory } from '@/lib/home-content'
import { cn } from '@/lib/utils'

const tagTone: Record<NewsCategory, string> = {
  works: 'bg-primary text-primary-foreground border-primary',
  report: 'bg-foreground text-background border-foreground',
  event: 'bg-background text-primary border-primary',
  release: 'bg-muted text-foreground border-border',
}

function formatDate(iso: string) {
  return iso.replaceAll('-', '.')
}

export function NewsTopics() {
  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col border-t">
        {newsItems.map((n) => (
          <li key={n.date + n.title} className="border-b">
            <a
              href={n.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col gap-3 px-1 py-5 transition-colors before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-primary before:opacity-0 before:transition-opacity hover:bg-muted hover:before:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:flex-row md:items-center md:gap-8 md:px-5 md:py-6"
            >
              <span className="flex shrink-0 items-center gap-4">
                <time dateTime={n.date} className="w-24 text-sm text-muted-foreground tabular-nums">
                  {formatDate(n.date)}
                </time>
                <span className={cn('w-20 border py-0.5 text-center text-xs font-bold', tagTone[n.category])}>
                  {newsCategories[n.category]}
                </span>
              </span>
              <span className="flex flex-1 items-start justify-between gap-4">
                <span className="line-clamp-3 leading-7 font-medium text-pretty underline-offset-4 group-hover:text-primary group-hover:underline md:line-clamp-2">
                  {n.title}
                </span>
                <ArrowUpRight
                  className="mt-1.5 size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
                <span className="sr-only">（NODE公式サイトを新しいタブで開く）</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="flex justify-center pt-2">
        <a
          href={newsIndexUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex min-h-12 w-full max-w-80 items-center justify-center bg-secondary px-12 py-3 text-sm font-bold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          News &amp; Topics 一覧
          <ArrowUpRight className="absolute right-4 size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
