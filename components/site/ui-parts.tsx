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
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        {sub && (
          <p className="flex items-center gap-3 font-condensed text-sm font-medium tracking-[0.2em] text-primary uppercase">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            {title}
          </p>
        )}
        <h2 id={id} className="text-2xl leading-snug font-bold text-balance md:text-4xl md:leading-tight">
          {sub ?? title}
        </h2>
      </div>
      {lead && <p className="max-w-3xl leading-relaxed text-pretty">{lead}</p>}
    </div>
  )
}

export function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-3 text-xl leading-snug font-bold text-balance md:text-2xl">
      <span className="h-6 w-1 shrink-0 bg-primary" aria-hidden="true" />
      {children}
    </h3>
  )
}

export function MoreButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-center">
      <Link
        href={href}
        className="flex h-12 w-full max-w-80 items-center justify-between gap-4 border border-foreground px-6 text-sm font-bold transition-colors hover:bg-foreground hover:text-background"
      >
        {children}
        <ChevronRight className="size-4" aria-hidden="true" />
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
  art,
}: {
  en: string
  sub?: string
  image?: string
  visual?: BannerVisual
  art?: React.ReactNode
}) {
  if (art) {
    return (
      <div className="border-b bg-muted">
        <Container className="grid items-center gap-6 py-10 md:grid-cols-[1fr_22rem] md:py-12">
          <BannerTitle en={en} sub={sub} />
          <div className="mx-auto w-full max-w-72 md:max-w-none">{art}</div>
        </Container>
      </div>
    )
  }
  if (!image && visual) return <PlaceholderBanner en={en} sub={sub} visual={visual} />
  return (
    <div className="relative h-44 w-full overflow-hidden bg-muted md:h-64 lg:h-72">
      <img src={image || '/placeholder.svg'} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="banner-overlay absolute inset-0" aria-hidden="true" />
      <Container className="relative flex h-full items-end pb-8 text-background md:pb-10">
        <BannerTitle en={en} sub={sub} />
      </Container>
    </div>
  )
}

function BannerTitle({ en, sub }: { en: string; sub?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="font-condensed text-5xl leading-none font-medium tracking-wide md:text-7xl">{en}</p>
      {sub && <p className="text-sm font-bold md:text-base">{sub}</p>}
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
}: {
  eyebrow?: string
  title: React.ReactNode
  lead?: React.ReactNode
}) {
  return (
    <header className="flex flex-col items-center gap-6">
      {eyebrow && <p className="text-sm font-medium text-primary">{eyebrow}</p>}
      <h1 className="text-center text-2xl leading-snug font-bold text-balance md:text-4xl">{title}</h1>
      {lead && <p className="max-w-3xl leading-relaxed text-pretty">{lead}</p>}
    </header>
  )
}
