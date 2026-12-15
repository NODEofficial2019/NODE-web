import { domains, focusThemes, serviceMatrix } from '@/lib/content'
import { CaseLinks, TagCasesLink } from '@/components/sections/related-cases'

export function ServiceMatrix() {
  return (
    <div className="flex flex-col gap-4">
      <div className="hidden grid-cols-[15rem_1fr_1fr] gap-px md:grid" aria-hidden="true">
        <div className="flex items-end p-4 text-xs text-muted-foreground">
          {'支援領域（サービス） ＼ 注力テーマ'}
        </div>
        {focusThemes.map((t) => (
          <div key={t.id} className="flex flex-col gap-1 bg-primary p-4 text-primary-foreground">
            <span className="text-xs font-bold opacity-80">主軸テーマ</span>
            <span className="text-lg font-bold">{t.label}</span>
            <span className="text-xs leading-relaxed opacity-90">{t.desc}</span>
          </div>
        ))}
      </div>

      <ul className="flex flex-col gap-6 md:gap-px md:bg-border">
        {domains.map((d) => (
          <li key={d.id} className="grid gap-px bg-border md:grid-cols-[15rem_1fr_1fr]">
            <div className="flex flex-col gap-2 bg-muted p-4">
              <span className="text-xs font-bold text-primary">{`支援領域 ${d.id}`}</span>
              <h3 className="leading-snug font-bold text-balance">{d.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{d.catch}</p>
              <TagCasesLink tag={d.tag} />
            </div>
            {focusThemes.map((t) => {
              const cell = serviceMatrix[d.id][t.id]
              return (
                <div key={t.id} className="flex flex-col gap-3 bg-background p-4">
                  <span className="text-xs font-bold text-primary md:hidden">{`× ${t.label}`}</span>
                  <p className="text-sm leading-relaxed">{cell.text}</p>
                  <CaseLinks ids={cell.caseIds} className="mt-auto" />
                </div>
              )
            })}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {focusThemes.map((t) => (
          <TagCasesLink key={t.id} tag={t.tag} label={`${t.label}の事例をすべて見る`} />
        ))}
      </div>
    </div>
  )
}
