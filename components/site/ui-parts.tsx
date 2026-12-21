import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { BannerVisual } from '@/lib/sitemap'

// Keeps the final few characters together so Japanese paragraphs never end on a lone 「す。」-style line.
export function NoOrphan({ children, tail = 6 }: { children: React.ReactNode; tail?: number }) {
  if (typeof children !== 'string' || children.length < tail * 3) return <>{children}</>
  const chars = Array.from(children)
  return (
    <>
      {chars.slice(0, -tail).join('')}
      <span className="whitespace-nowrap">{chars.slice(-tail).join('')}</span>
    </>
  )
}

// Wraps short labels only at natural phrase boundaries (after spaces, 「、」, 「を」 or 「／」).
export function Phrases({ text }: { text: string }) {
  const parts = text.split(/(?<=[ 、を／])/)
  if (parts.length < 2) return <>{text}</>
  return (
    <>
      {parts.map((part, i) =>
        part.length > 10 ? (
          <span key={`${i}-${part}`}>
            {part.slice(0, -4)}
            <span className="whitespace-nowrap">{part.slice(-4)}</span>
          </span>
        ) : (
          <span key={`${i}-${part}`} className="inline-block">
            {part}
          </span>
        ),
      )}
    </>
  )
}

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-5xl px-5 md:px-8', className)}>{children}</div>
}

export function ContentBlock({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('flex flex-col gap-6 bg-muted p-6 sm:p-8 md:p-12', className)}>{children}</div>
}

export function SectionHeading({
  id,
  title,
  sub,
  lead,
}: {
  id?: string
  title: React.ReactNode
  sub?: string
  lead?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-5">
      <h2
        id={id}
        className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-l-[6px] border-primary pl-4 text-3xl leading-tight font-medium text-primary lg:text-4xl"
      >
        {title}
        {sub && <span className="text-sm font-bold tracking-wide text-foreground">{sub}</span>}
      </h2>
      {lead && <p className="prose-width leading-8 text-pretty text-foreground/85"><NoOrphan>{lead}</NoOrphan></p>}
    </div>
  )
}

export function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="border-b border-primary pb-4 text-xl leading-snug font-bold text-balance md:text-[1.625rem]">{children}</h3>
  )
}

export function MoreButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-center pt-2">
      <Link
        href={href}
        className="group relative flex min-h-12 w-full max-w-80 items-center justify-center bg-secondary px-12 py-3 text-center text-sm font-bold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {children}
        <ChevronRight
          className="absolute right-4 size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </Link>
    </div>
  )
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex w-fit items-center gap-1 text-sm font-bold text-primary underline-offset-4 hover:underline"
    >
      {children}
      <ChevronRight
        className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
        aria-hidden="true"
      />
    </Link>
  )
}

export function PageBanner({
  en,
  sub,
  image,
  visual,
}: {
  en: string
  sub?: string
  image?: string
  visual?: BannerVisual
}) {
  if (!image && visual) return <PlaceholderBanner en={en} sub={sub} visual={visual} />
  return (
    <div className="relative h-48 w-full overflow-hidden bg-muted md:h-80 lg:h-[28rem]">
      <img src={image || '/placeholder.svg'} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="banner-overlay absolute inset-0" aria-hidden="true" />
      <div className="relative flex flex-col items-center gap-2 pt-10 text-background md:pt-14">
        <p className="border-b-2 border-background pb-1 text-3xl font-bold md:text-4xl">{en}</p>
        {sub && <p className="text-sm font-medium">{sub}</p>}
      </div>
    </div>
  )
}

// Temporary stand-in until the generated key visual is supplied; `visual.prompt` is the brief for the image.
function PlaceholderBanner({ en, sub, visual }: { en: string; sub?: string; visual: BannerVisual }) {
  return (
    <div
      role="img"
      aria-label={visual.alt}
      data-image-prompt={visual.prompt}
      className="relative flex h-48 w-full flex-col items-center overflow-hidden bg-primary text-primary-foreground md:h-80 lg:h-[28rem]"
    >
      <div className="relative flex flex-col items-center gap-2 pt-10 md:pt-14" aria-hidden="true">
        <p className="border-b-2 border-primary-foreground pb-1 text-3xl font-bold md:text-4xl">{en}</p>
        {sub && <p className="text-sm font-medium">{sub}</p>}
      </div>
      <div
        className="mx-5 mt-auto mb-5 hidden max-w-3xl flex-col gap-2 border border-dashed border-primary-foreground/60 p-4 text-xs leading-relaxed md:flex"
        aria-hidden="true"
      >
        <p className="font-bold">{`ビジュアル差し替え予定：${visual.concept}`}</p>
        <p className="opacity-90">{`alt：${visual.alt}`}</p>
        <p className="line-clamp-3 opacity-75">{`生成用プロンプト：${visual.prompt}`}</p>
      </div>
    </div>
  )
}

export function PageTitle({
  eyebrow,
  title,
  lead,
  foundation,
  hideEyebrow = false,
  hideTitle = false,
  hideLead = false,
}: {
  eyebrow?: string
  title: React.ReactNode
  lead?: React.ReactNode
  foundation?: string[]
  hideEyebrow?: boolean
  hideTitle?: boolean
  hideLead?: boolean
}) {
  return (
    <header className="flex flex-col items-center gap-5 md:gap-6">
      {!hideEyebrow && eyebrow && <p className="text-sm font-bold tracking-wide text-primary">{eyebrow}</p>}
      {!hideTitle && (
        <h1 className="max-w-4xl text-center text-[1.625rem] leading-snug font-bold text-balance md:text-4xl md:leading-snug lg:text-[2.75rem]">
          {title}
        </h1>
      )}
      {!hideLead && lead && <p className="prose-width leading-8 text-pretty text-foreground/85 md:text-center md:text-[1.0625rem]"><NoOrphan>{lead}</NoOrphan></p>}
      {foundation && foundation.length > 0 && <FoundationStrip items={foundation} />}
    </header>
  )
}

export function FoundationStrip({ items, className }: { items: string[]; className?: string }) {
  return (
    <div className={cn('flex max-w-3xl flex-col items-center gap-2 border-t pt-5 text-center md:flex-row md:gap-4', className)}>
      <p className="shrink-0 text-xs font-bold text-muted-foreground">共創を支える専門性</p>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {items.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </div>
  )
}
