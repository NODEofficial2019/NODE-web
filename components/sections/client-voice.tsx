import { clientVoices } from '@/lib/home-content'

export function ClientVoice() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
      {clientVoices.map((v) => (
        <li key={v.name} className="flex">
          <figure className="flex w-full flex-col gap-5 border bg-background p-6 md:p-7">
            <blockquote className="flex-1 text-sm leading-7 text-foreground/85">
              <span className="mb-1 block text-4xl leading-none font-bold text-primary" aria-hidden="true">
                {'“'}
              </span>
              {v.quote}
            </blockquote>
            <figcaption className="flex items-center gap-4 border-t pt-5">
              <img
                src={v.image || '/placeholder.svg'}
                alt={`${v.company} ${v.name}`}
                className="size-16 shrink-0 rounded-full bg-muted object-cover"
              />
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm font-bold">{v.company}</span>
                <span className="text-xs leading-5 text-muted-foreground">{v.role}</span>
                <span className="text-sm font-bold">{v.name}</span>
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}
