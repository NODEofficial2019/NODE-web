'use client'

import { NoOrphan } from '@/components/site/ui-parts'
import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cases, domains, focusThemes, type CaseItem, type ThemeId } from '@/lib/content'
import { OriginTag } from '@/components/sections/home-blocks'
import { cn } from '@/lib/utils'

function FilterRow<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { value: T; label: string }[]
  value: T | null
  onChange: (v: T | null) => void
}) {
  const all = [{ value: null, label: 'すべて' }, ...options]
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-start md:gap-6">
      <p className="shrink-0 pt-1.5 text-xs font-bold text-muted-foreground md:w-28">{label}</p>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {all.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              'border px-3 py-1.5 text-sm transition-colors',
              value === o.value ? 'border-primary bg-primary text-primary-foreground' : 'bg-background hover:border-primary hover:text-primary',
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function PartyChain({ parties, className }: { parties: string[]; className?: string }) {
  return (
    <p className={cn('flex flex-wrap items-center gap-1 text-xs font-bold text-primary', className)}>
      <span className="sr-only">共感でつながった関係者：</span>
      {parties.map((p, i) => (
        <span key={p} className="flex items-center gap-1">
          {i > 0 && (
            <span aria-hidden="true" className="font-normal text-primary/60">
              {'⇄'}
            </span>
          )}
          <span className="border border-primary/40 bg-background px-1.5 py-0.5">{p}</span>
        </span>
      ))}
    </p>
  )
}

export function CaseCard({ item }: { item: CaseItem }) {
  return (
    <Link href={`/lab/cases/${item.id}`} className="group card-interactive flex h-full flex-col gap-5 border bg-background">
      <div className="aspect-[3/2] overflow-hidden bg-muted">
        <img
          src={item.image || '/placeholder.svg'}
          alt=""
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-5 px-5 pb-6 md:px-6">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <p className="flex flex-wrap gap-2 text-xs">
              <OriginTag origin={item.origin} />
              {item.themes.map((t) => (
                <span key={t} className="bg-primary px-2 py-0.5 font-bold text-primary-foreground">
                  {focusThemes.find((f) => f.id === t)?.label}
                </span>
              ))}
            </p>
            <p className="truncate text-xs text-muted-foreground">{item.client}</p>
          </div>
          <h3 className="line-clamp-3 min-h-[4.125em] text-lg leading-snug font-bold text-pretty group-hover:text-primary">
            {item.title}
          </h3>
        </div>

        <dl className="flex flex-col gap-4 text-sm">
          <div className="flex flex-col gap-2.5 bg-muted p-4">
            <dt className="text-xs font-bold">生まれた共感・共創</dt>
            <dd className="flex flex-col gap-2.5">
              <PartyChain parties={item.empathy.parties} />
              <span className="line-clamp-4 leading-7 text-foreground/85"><NoOrphan>{item.empathy.body}</NoOrphan></span>
            </dd>
          </div>
          <div className="flex flex-col gap-1.5 border-l-2 border-primary pl-4">
            <dt className="text-xs font-bold text-primary">創出した事業・サービス</dt>
            <dd className="line-clamp-3 leading-7 font-bold">
              <NoOrphan tail={4}>{item.created}</NoOrphan>
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-col gap-4 border-t pt-4">
          <div className="flex flex-col gap-1.5">
            <p className="text-xs font-bold text-muted-foreground">支えたアプローチ</p>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
              {item.supports.map((s) => (
                <li key={s}>{`#${s}`}</li>
              ))}
            </ul>
          </div>
          <span className="flex items-center gap-1 text-sm font-bold text-primary">
            事例を読む
            <ChevronRight
              className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  )
}

export function CasesExplorer({
  limit,
  showFilter = true,
  initialTheme = null,
  initialDomain = null,
}: {
  limit?: number
  showFilter?: boolean
  initialTheme?: ThemeId | null
  initialDomain?: number | null
}) {
  const [theme, setTheme] = useState<ThemeId | null>(initialTheme)
  const [domain, setDomain] = useState<number | null>(initialDomain)
  const filtered = cases.filter(
    (c) => (!theme || c.themes.includes(theme)) && (!domain || c.domains.includes(domain)),
  )
  const visible = limit ? filtered.slice(0, limit) : filtered

  return (
    <div className="flex flex-col gap-8">
      {showFilter && (
        <div className="flex flex-col gap-4 bg-muted p-5 md:p-6">
          <FilterRow
            label="注力テーマ"
            options={focusThemes.map((t) => ({ value: t.id, label: t.label }))}
            value={theme}
            onChange={setTheme}
          />
          <FilterRow
            label="支えたアプローチ"
            options={domains.map((d) => ({ value: d.id, label: d.title }))}
            value={domain}
            onChange={setDomain}
          />
          <p className="text-xs text-muted-foreground" aria-live="polite">{`${filtered.length}件の事例`}</p>
        </div>
      )}

      <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => (
          <li key={c.id}>
            <CaseCard item={c} />
          </li>
        ))}
      </ul>
      {visible.length === 0 && (
        <div className="flex flex-col items-start gap-3">
          <p className="text-sm text-muted-foreground">この組み合わせの事例は、現在準備中です。</p>
          <button
            type="button"
            onClick={() => {
              setTheme(null)
              setDomain(null)
            }}
            className="text-sm font-bold text-primary hover:underline"
          >
            絞り込みを解除する
          </button>
        </div>
      )}
    </div>
  )
}
