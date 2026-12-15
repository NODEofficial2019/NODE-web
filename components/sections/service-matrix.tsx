import { domains, focusThemes, serviceMatrix } from '@/lib/content'
import { CaseLinks, FilteredCasesLink } from '@/components/sections/related-cases'

export function ServiceMatrix() {
  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-x-6 md:gap-y-0">
      {focusThemes.map((t) => (
        <section
          key={t.id}
          aria-labelledby={`theme-${t.id}`}
          className="grid content-start gap-px bg-border md:row-span-6 md:grid-rows-subgrid"
        >
          <header className="flex flex-col gap-2 bg-primary p-5 text-primary-foreground">
            <span className="text-xs font-bold opacity-80">注力テーマ ― 向き合う社会課題</span>
            <h3 id={`theme-${t.id}`} className="text-xl font-bold">
              {t.label}
            </h3>
            <p className="text-sm leading-relaxed opacity-90">{t.desc}</p>
          </header>

          {domains.map((d) => {
            const cell = serviceMatrix[d.id][t.id]
            return (
              <div key={d.id} className="flex flex-col gap-3 bg-background p-5">
                <p className="flex items-baseline gap-2">
                  <span className="text-xs font-bold text-primary">{`支援領域 ${d.id}`}</span>
                  <span className="text-sm font-bold">{d.title}</span>
                </p>
                <p className="text-sm leading-relaxed">{cell.text}</p>
                <div className="mt-auto flex flex-col gap-2">
                  <CaseLinks ids={cell.caseIds} />
                  <FilteredCasesLink theme={t.id} domain={d.id} label="この掛け合わせの事例を見る" />
                </div>
              </div>
            )
          })}

          <div className="flex bg-muted px-5 py-3">
            <FilteredCasesLink theme={t.id} label={`${t.label}の事例をすべて見る`} />
          </div>
        </section>
      ))}
    </div>
  )
}
