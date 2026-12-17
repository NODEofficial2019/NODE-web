import { NoOrphan } from '@/components/site/ui-parts'
import { clientVoices } from '@/lib/home-content'
import { cn } from '@/lib/utils'

export function ClientVoice() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-6">
      {clientVoices.map((v, i) => (
        <li
          key={v.name}
          className={cn('flex', i < 3 ? 'lg:col-span-2' : 'lg:col-span-3', i === 4 && 'md:col-span-2 lg:col-span-3')}
        >
          <figure className="flex w-full flex-col gap-5 border bg-background p-6 md:p-8">
            <figcaption className="flex items-center gap-4">
              <img
                src={v.image || '/placeholder.svg'}
                alt={`${v.company} ${v.name}`}
                className="size-14 shrink-0 rounded-full bg-muted object-cover md:size-16 lg:size-14"
              />
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="phrase-break text-sm leading-snug font-bold">{v.company}</span>
                <span className="phrase-break text-xs leading-5 text-muted-foreground">{v.role}</span>
                <span className="text-sm font-bold">{v.name}</span>
              </span>
            </figcaption>
            <p className="phrase-break border-l-2 border-primary pl-4 text-base leading-snug font-bold text-primary md:text-lg">
              {v.highlight}
            </p>
            <blockquote className="text-sm leading-7 text-foreground/85"><NoOrphan>{v.quote}</NoOrphan></blockquote>
          </figure>
        </li>
      ))}
    </ul>
  )
}
