import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react'
import { caseOrigins, cases, insights, type CaseOrigin } from '@/lib/content'
import { NoOrphan } from '@/components/site/ui-parts'
import { cn } from '@/lib/utils'

export const originTone: Record<CaseOrigin, string> = {
  economic: 'bg-secondary text-secondary-foreground',
  social: 'bg-accent text-accent-foreground',
}

export function OriginTag({ origin, className }: { origin: CaseOrigin; className?: string }) {
  return (
    <span className={cn('w-fit px-2 py-0.5 text-xs font-bold', originTone[origin], className)}>
      {caseOrigins[origin].label}
    </span>
  )
}

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="bg-hero text-hero-foreground">
      <div className="grid md:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-center gap-6 px-5 py-12 md:px-10 md:py-16 lg:px-16 lg:py-20">
          <p className="text-sm font-bold tracking-wide opacity-90">わが未知をゆく人と、共にゆく</p>
          <h1
            id="hero-title"
            className="text-[1.75rem] leading-snug font-bold text-balance md:text-4xl md:leading-snug lg:text-5xl lg:leading-tight"
          >
            <span className="inline-block">社会価値と経済価値を、</span>
            <span className="inline-block">どう両立するか。</span>
          </h1>
          <p className="max-w-xl leading-8 opacity-90">
            <NoOrphan>
              {
                '正解をAIが探せる時代だからこそ、正解を納品するのではなく、クライアントが「自走する状態」を共に創る。NODEは、「共感（意味）」と「数字（経済価値）」の両輪をマネジメントする、共感価値経営の伴走ファームです。'
              }
            </NoOrphan>
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Link
              href="/contact"
              className="group flex min-h-12 items-center justify-center gap-2 bg-cta px-6 py-3 text-sm font-bold text-cta-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-foreground"
            >
              まずは相談・ディスカッション
              <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link
              href="/approach"
              className="group flex min-h-12 items-center justify-center gap-2 border border-hero-foreground/70 px-6 py-3 text-sm font-bold transition-colors hover:bg-hero-foreground hover:text-hero focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-foreground"
            >
              Approachを見る
              <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="relative aspect-[16/10] md:aspect-auto">
          <img
            src="/images/banner-purpose-top-warm.jpg"
            alt="川沿いの遊歩道で、年代の異なる人たちが立ち止まり、和やかに言葉を交わしている様子"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}

function LayerLabel({ step, en, ja }: { step: string; en: string; ja: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-xs font-bold tracking-widest text-primary">{step}</span>
      <span className="text-xs font-bold tracking-widest text-muted-foreground">{en}</span>
      <span className="text-sm font-bold">{ja}</span>
    </div>
  )
}

function LayerArrow() {
  return (
    <div aria-hidden="true" className="flex justify-center py-1 text-primary">
      <ArrowDown className="size-5" />
    </div>
  )
}

export function ConceptLayers() {
  return (
    <figure aria-labelledby="concept-caption" className="flex flex-col gap-2">
      <ol className="flex flex-col">
        <li className="flex flex-col gap-3 border bg-background p-6 md:p-8">
          <LayerLabel step="01" en="WHY" ja="問い" />
          <p className="text-xl leading-snug font-bold text-balance md:text-2xl">社会価値と経済価値を、どう両立するか</p>
          <p className="text-sm leading-relaxed text-foreground/85">NODEの主題であり、存在する理由です。</p>
        </li>
        <li aria-hidden="true">
          <LayerArrow />
        </li>
        <li className="flex flex-col gap-5 border-2 border-primary bg-background p-6 md:p-8">
          <LayerLabel step="02" en="HOW" ja="方法" />
          <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
            <div className="flex flex-col gap-1 bg-secondary p-4 text-secondary-foreground">
              <span className="text-xs font-bold opacity-80">数字</span>
              <span className="font-bold">経済価値・成果</span>
              <span className="text-xs leading-relaxed opacity-80">売上・利益・KGI/KPI</span>
            </div>
            <div aria-hidden="true" className="flex items-center justify-center text-primary">
              <ArrowRight className="size-5 rotate-90 md:rotate-0" />
            </div>
            <div className="flex flex-col items-center justify-center gap-1 bg-primary p-5 text-center text-primary-foreground">
              <span className="text-xl font-bold md:text-2xl">共感価値経営</span>
              <span className="text-xs leading-relaxed opacity-90">数字と共感の両方を舵取りするマネジメント</span>
            </div>
            <div aria-hidden="true" className="flex items-center justify-center text-primary">
              <ArrowRight className="size-5 -rotate-90 md:rotate-180" />
            </div>
            <div className="flex flex-col gap-1 bg-accent p-4 text-accent-foreground md:text-right">
              <span className="text-xs font-bold opacity-80">共感</span>
              <span className="font-bold">社会価値・意味</span>
              <span className="text-xs leading-relaxed opacity-80">人の幸せ・働く意味</span>
            </div>
          </div>
        </li>
        <li aria-hidden="true">
          <LayerArrow />
        </li>
        <li className="flex flex-col gap-3 bg-muted p-6 md:p-8">
          <LayerLabel step="03" en="WHAT" ja="目指す世界" />
          <p className="text-xl leading-snug font-bold text-balance md:text-2xl">共感価値経済圏</p>
          <p className="text-sm leading-relaxed text-foreground/85">
            <NoOrphan>{'価値と経済がともに循環し、拡大していく世界。注力テーマは、ウェルビーイング × サステナビリティです。'}</NoOrphan>
          </p>
        </li>
      </ol>
      <figcaption id="concept-caption" className="sr-only">
        NODEの考え方の3層構造。問いは社会価値と経済価値の両立、方法は数字と共感を合流させる共感価値経営、目指す世界は共感価値経済圏。
      </figcaption>
    </figure>
  )
}

export function CasePickup({ ids }: { ids: string[] }) {
  const items = ids.map((id) => cases.find((c) => c.id === id)).filter((c) => c !== undefined)
  return (
    <ul className="grid gap-5 md:grid-cols-3 md:gap-6">
      {items.map((c) => (
        <li key={c.id} className="flex">
          <Link href={`/lab/cases/${c.id}`} className="group card-interactive flex w-full flex-col border bg-background">
            <div className="aspect-[16/10] overflow-hidden bg-muted">
              <img
                src={c.image || '/placeholder.svg'}
                alt=""
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <OriginTag origin={c.origin} />
              <p className="text-xs text-muted-foreground">{c.client}</p>
              <p className="line-clamp-3 leading-relaxed font-bold group-hover:text-primary">
                <NoOrphan>{c.title}</NoOrphan>
              </p>
              <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-bold text-primary">
                事例を読む
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function LatestLabReports({ limit = 3 }: { limit?: number }) {
  const items = insights.filter((i) => i.date).slice(0, limit)
  return (
    <ul className="flex flex-col border-t">
      {items.map((item) => (
        <li key={item.url} className="border-b">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-1 py-4 transition-colors hover:text-primary md:flex-row md:items-center md:gap-6"
          >
            <span className="flex shrink-0 items-center gap-3 text-xs md:w-48">
              <span className="text-muted-foreground">{item.date}</span>
              <span className="border px-1.5 py-0.5 font-bold">{item.kind}</span>
            </span>
            <span className="flex-1 text-sm leading-relaxed font-bold">{item.title}</span>
            <ArrowUpRight className="hidden size-4 shrink-0 text-primary md:block" aria-hidden="true" />
            <span className="sr-only">（新しいタブで開きます）</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
