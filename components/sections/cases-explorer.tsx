'use client'

import { useState } from 'react'
import Link from 'next/link'
import { cases, domains, focusThemes, type CaseItem, type ThemeId } from '@/lib/content'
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

export function CaseCard({ item }: { item: CaseItem }) {
  return (
    <Link href={`/lab/cases/${item.id}`} className="group flex h-full flex-col gap-4 border bg-background transition-colors hover:border-primary">
      <div className="aspect-[3/2] overflow-hidden bg-muted">
        <img
          src={item.image || '/placeholder.svg'}
          alt=""
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 px-5 pb-5">
        <ul className="flex flex-wrap gap-1.5" aria-label="タグ">
          {item.themes.map((t) => (
            <li key={t} className="bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
              {focusThemes.find((f) => f.id === t)?.label}
            </li>
          ))}
          {item.domains.map((id) => (
            <li key={id} className="border border-primary px-2 py-0.5 text-xs text-primary">
              {domains.find((d) => d.id === id)?.title}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1">
          <p className="text-xs text-muted-foreground">{item.client}</p>
          <h3 className="leading-snug font-bold text-balance group-hover:text-primary">{item.title}</h3>
        </div>
        <p className="text-sm leading-relaxed">{item.summary}</p>
        <dl className="mt-auto flex flex-col gap-2 border-t pt-3 text-sm">
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 text-xs font-bold leading-6">経済価値</dt>
            <dd className="leading-relaxed">{item.outcomes.economic}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 text-xs font-bold leading-6 text-primary">社会価値</dt>
            <dd className="leading-relaxed">{item.outcomes.social}</dd>
          </div>
        </dl>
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
            label="社会課題軸"
            options={focusThemes.map((t) => ({ value: t.id, label: t.label }))}
            value={theme}
            onChange={setTheme}
          />
          <FilterRow
            label="サービス領域"
            options={domains.map((d) => ({ value: d.id, label: d.title }))}
            value={domain}
            onChange={setDomain}
          />
          <p className="text-xs text-muted-foreground" aria-live="polite">{`${filtered.length}件の事例`}</p>
        </div>
      )}

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
