import Link from 'next/link'
import { insights, jasonReport } from '@/lib/content'
import { TextLink } from '@/components/site/ui-parts'

export function JasonReportFeature({ full = false }: { full?: boolean }) {
  return (
    <article className="flex flex-col gap-6 border-2 border-primary p-6 md:p-10">
      <span className="w-fit bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">{jasonReport.label}</span>
      <p className="border-l-4 border-primary pl-4 leading-relaxed font-bold">{`問い：${jasonReport.question}`}</p>
      <h3 className="text-xl leading-snug font-bold text-balance md:text-2xl">{jasonReport.title}</h3>
      <p className="text-sm leading-relaxed">{jasonReport.summary}</p>
      {jasonReport.findings.length > 0 && (
        <div className="flex flex-col gap-2 bg-muted p-5">
          <p className="text-xs font-bold text-primary">今号の発見</p>
          <ul className="flex flex-col gap-2">
            {jasonReport.findings.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <img src="/images/ico_check.png" alt="" className="mt-0.5 size-4 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      )}
      {!full && <TextLink href="/lab/insights/jason">ジェイソンレポートを読む</TextLink>}
    </article>
  )
}

export function InsightsList({ limit }: { limit?: number }) {
  const items = limit ? insights.slice(0, limit) : insights
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
      {items.map((item) => (
        <li key={item.title}>
          <Link href="/lab/insights/reports" className="group flex flex-col gap-3">
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={item.image || '/placeholder.svg'}
                alt=""
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="text-xs font-bold text-primary">{item.theme}</span>
            <p className="text-sm leading-relaxed group-hover:text-primary">{item.title}</p>
            <time className="text-xs text-muted-foreground">{item.date}</time>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function ReportsContent() {
  const themes = Array.from(new Set(insights.map((i) => i.theme)))
  return (
    <>
      <div className="flex flex-col gap-4">
        <p className="text-sm font-bold">研究テーマ</p>
        <ul className="flex flex-wrap gap-2">
          {themes.map((t) => (
            <li key={t} className="border border-primary px-3 py-1.5 text-sm text-primary">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <InsightsList />
    </>
  )
}
