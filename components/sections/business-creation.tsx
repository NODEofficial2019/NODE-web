import { Database, Gauge, Route, ScanSearch, RefreshCw, type LucideIcon } from 'lucide-react'
import { creationPillars, dataFoundation, domains } from '@/lib/content'
import { CaseLinks, FilteredCasesLink } from '@/components/sections/related-cases'
import { cn } from '@/lib/utils'

const methodIcons: Record<number, LucideIcon> = { 1: ScanSearch, 2: Route, 3: Gauge, 4: RefreshCw }

function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('font-condensed text-xs font-medium tracking-[0.2em] uppercase', className)}>{children}</p>
}

function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 py-6" aria-hidden="true">
      <span className="h-px flex-1 bg-border" />
      <span className="text-xs font-bold text-muted-foreground">{label}</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  )
}

export function BusinessCreationStructure({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col gap-3 bg-primary px-6 py-7 text-primary-foreground md:flex-row md:items-end md:justify-between md:gap-10 md:px-8">
        <div className="flex flex-col gap-2">
          <Eyebrow className="opacity-80">Main Service</Eyebrow>
          <h3 className="text-xl leading-snug font-bold text-balance md:text-2xl">新しい時代の事業・サービス創造の支援</h3>
        </div>
        <p className="text-sm leading-relaxed text-pretty opacity-90 md:max-w-sm">
          マーケティングとデータ分析の知見で、共感され、選ばれ続ける事業・サービスを生み出し、成果が出るまで伴走します。
        </p>
      </div>

      <div className="grid md:grid-cols-2" aria-hidden="true">
        <span className="mx-auto h-6 w-px bg-primary" />
        <span className="mx-auto hidden h-6 w-px bg-primary md:block" />
      </div>

      <ul className="grid gap-4 md:grid-cols-2" aria-label="事業創造の2つの柱">
        {creationPillars.map((p) => (
          <li key={p.id} className="flex flex-col gap-4 border border-t-4 border-t-primary bg-background p-6">
            <div className="flex flex-col gap-1">
              <Eyebrow className="text-primary">{p.en}</Eyebrow>
              <h4 className="text-lg leading-snug font-bold">{p.title}</h4>
            </div>
            <p className="text-sm leading-relaxed">{p.desc}</p>
            {!compact && (
              <ul className="flex flex-col border-t" aria-label="主な取り組み">
                {p.elements.map((e) => (
                  <li key={e} className="flex items-start gap-3 border-b py-2.5 text-sm">
                    <span className="mt-2 size-1.5 shrink-0 bg-primary" aria-hidden="true" />
                    {e}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-auto flex flex-col gap-2">
              <CaseLinks ids={p.caseIds} />
              {!compact && <FilteredCasesLink theme={p.id} label="このテーマの事例を見る" />}
            </div>
          </li>
        ))}
      </ul>

      <Divider label="事業創造を実現する構成パーツ（手段）" />

      <ul className="grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-4" aria-label="構成パーツ">
        {domains.map((d) => {
          const Icon = methodIcons[d.id]
          return (
            <li key={d.id} className="flex flex-col gap-2 bg-background p-5">
              <Icon className="size-5 text-primary" aria-hidden="true" />
              <h4 className="text-sm leading-snug font-bold">{d.title}</h4>
              {!compact && <p className="text-xs leading-relaxed text-muted-foreground">{d.catch}</p>}
            </li>
          )
        })}
      </ul>

      <div className="flex flex-col gap-3 border border-t-0 bg-muted p-5 md:flex-row md:items-center md:gap-6">
        <div className="flex shrink-0 items-center gap-2">
          <Database className="size-5 text-primary" aria-hidden="true" />
          <p className="text-sm font-bold">{dataFoundation.title}</p>
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-label="データ活用の例">
          {dataFoundation.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
      {!compact && <p className="pt-3 text-xs leading-relaxed text-muted-foreground">{dataFoundation.desc}</p>}
    </div>
  )
}
