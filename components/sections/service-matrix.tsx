import { NoOrphan } from '@/components/site/ui-parts'
import { ArrowDown, ArrowRight, X } from 'lucide-react'
import { domains, focusThemes } from '@/lib/content'

export function ServiceMatrix() {
  return (
    <figure className="flex flex-col border border-primary" aria-label="事業・サービス創造支援の構造">
      <p className="bg-foreground px-5 py-3 text-center text-sm font-bold text-background">
        主軸 ― 新しい時代の、事業とサービスの創造を支援する
      </p>

      <div className="flex flex-col gap-4 p-4 md:p-6">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold text-primary">注力テーマ（何を創るか）</p>
          <ul className="grid gap-3 md:grid-cols-2">
            {focusThemes.map((t) => (
              <li key={t.id} className="flex flex-col gap-2 bg-primary p-5 text-primary-foreground">
                <span className="text-lg leading-snug font-bold text-balance md:text-xl">{t.service}</span>
                <span className="text-sm leading-relaxed opacity-90"><NoOrphan>{t.desc}</NoOrphan></span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center" aria-hidden="true">
          <span className="flex size-9 items-center justify-center rounded-full border border-primary bg-background text-primary">
            <X className="size-5" />
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold text-muted-foreground">支援領域（事業創造を実現する構成パーツ）</p>
          <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">
            {domains.map((d, i) => (
              <li key={d.id} className="flex flex-col gap-2 md:flex-1 md:flex-row md:items-center">
                {i > 0 && (
                  <span className="flex justify-center text-primary" aria-hidden="true">
                    <ArrowDown className="size-4 md:hidden" />
                    <ArrowRight className="hidden size-4 md:block" />
                  </span>
                )}
                <div className="flex flex-1 flex-col gap-1 self-stretch border bg-muted p-4">
                  <span className="text-xs font-bold text-primary">{`支援領域 ${d.id}`}</span>
                  <span className="text-sm leading-snug font-bold text-pretty">{d.title}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </figure>
  )
}
