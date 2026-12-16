import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { BannerVisual } from '@/lib/sitemap'

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-5xl px-5', className)}>{children}</div>
}

export function ContentBlock({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('flex flex-col gap-4 bg-muted p-6 md:p-8', className)}>{children}</div>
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
    <div className="flex flex-col gap-6">
      <h2
        id={id}
        className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-l-8 border-primary pl-3 text-2xl leading-tight font-medium text-primary lg:text-3xl"
      >
        {title}
        {sub && <span className="text-sm font-normal text-foreground">{sub}</span>}
      </h2>
      {lead && <p className="leading-relaxed text-pretty">{lead}</p>}
    </div>
  )
}

export function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="border-b-2 border-primary pb-2 text-xl font-bold md:text-2xl">{children}</h3>
}

export function MoreButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-center">
      <Link
        href={href}
        className="relative flex h-10 w-full max-w-80 items-center justify-center bg-secondary px-10 text-sm text-secondary-foreground transition-opacity hover:opacity-80"
      >
        {children}
        <ChevronRight className="absolute right-3 size-4" aria-hidden="true" />
      </Link>
    </div>
  )
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex w-fit items-center gap-1 text-sm text-primary hover:underline">
      {children}
      <ChevronRight className="size-4" aria-hidden="true" />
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
  hideTitle = false,
  hideLead = false,
}: {
  eyebrow?: string
  title: React.ReactNode
  lead?: React.ReactNode
  foundation?: string[]
  hideTitle?: boolean
  hideLead?: boolean
}) {
  return (
    <header className="flex flex-col items-center gap-6">
      {eyebrow && <p className="text-sm font-medium text-primary">{eyebrow}</p>}
      {!hideTitle && <h1 className="text-center text-2xl leading-snug font-bold text-balance md:text-4xl">{title}</h1>}
      {!hideLead && lead && <p className="max-w-3xl leading-relaxed text-pretty">{lead}</p>}
      {foundation && foundation.length > 0 && (
        <div className="flex max-w-3xl flex-col items-center gap-2 border-t pt-5 text-center md:flex-row md:gap-4">
          <p className="shrink-0 text-xs font-bold text-muted-foreground">共創を支える専門性</p>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {foundation.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
