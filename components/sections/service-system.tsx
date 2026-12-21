import { Fragment } from 'react'
import { ArrowDown, X } from 'lucide-react'
import { researchNotes, serviceMenus, trialPacks, type ServiceItem } from '@/lib/content'
import { NoOrphan } from '@/components/site/ui-parts'
import { cn } from '@/lib/utils'

function PhraseTitle({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((part, i) => (
        <Fragment key={part}>
          {i > 0 && ' '}
          <span className="inline-block">{part}</span>
        </Fragment>
      ))}
    </>
  )
}

const focusThemeCards = [
  { title: 'ウェルビーイング', body: '人が心地よく、幸せに生きること。お客さまと社員の幸せを、事業の価値に変えていく。' },
  { title: 'サステナビリティ', body: '環境や社会のしくみを壊さず、その幸せを持続的につくり続けること。' },
]

function AreaBox({
  title,
  consult,
  role,
  items,
  className,
}: {
  title: string
  consult: string
  role: string
  items: ServiceItem[]
  className?: string
}) {
  return (
    <div className={cn('relative z-10 flex flex-col gap-3 border-2 border-primary bg-background p-5', className)}>
      <div className="flex flex-col gap-0.5 text-center">
        <span className="text-xs font-bold text-muted-foreground">{role}</span>
        <h3 className="text-lg leading-snug font-bold text-primary">{title}</h3>
        <span className="text-sm font-bold text-primary">{`（${consult}）`}</span>
      </div>
      <ul className="flex flex-col gap-2 border-t border-primary/25 pt-3">
        {items.map((item) => (
          <li key={item.name} className="flex gap-2 text-sm leading-relaxed">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            <span className="flex flex-col">
              <span className="font-bold">{item.name}</span>
              {item.detail && <span className="text-xs text-muted-foreground">{item.detail}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ResearchNote({ text, className }: { text: string; className?: string }) {
  return (
    <p className={cn('relative z-10 text-sm leading-relaxed font-bold text-foreground/80', className)}>
      <span className="bg-background px-1">{text}</span>
    </p>
  )
}

export function ServiceSystem() {
  const [axis, customer, employee, partner] = serviceMenus
  return (
    <figure aria-labelledby="service-system-caption" className="flex flex-col border border-primary">
      <div className="bg-foreground px-5 py-3 text-center text-sm font-bold text-background">
        主軸 ― ウェルビーイング × サステナビリティを、経済価値に変えていく
      </div>

      <div className="flex flex-col gap-6 p-5 md:p-8">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold text-primary">注力テーマ</p>
          <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            {focusThemeCards.map((theme, i) => (
              <Fragment key={theme.title}>
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="flex size-9 items-center justify-center self-center justify-self-center rounded-full border border-primary text-primary"
                  >
                    <X className="size-4" />
                  </span>
                )}
                <div className="flex h-full flex-col gap-2 bg-primary p-5 text-primary-foreground md:p-6">
                  <span className="text-xl font-bold md:text-2xl">{theme.title}</span>
                  <span className="text-sm leading-relaxed">
                    <NoOrphan>{theme.body}</NoOrphan>
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="flex justify-center">
          <ArrowDown className="size-5" />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold text-primary">アプローチ ― 方針を軸に、3つの支援を連動させる</p>

          <div className="relative grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-x-6 lg:gap-y-4 lg:px-4 lg:py-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[16%] inset-y-[14%] hidden rounded-full border-2 border-dashed border-primary/35 lg:block"
            />

            <div className="relative z-10 flex flex-col items-center gap-3 lg:col-start-2 lg:row-start-2">
              <div className="flex size-64 flex-col items-center justify-center gap-2 rounded-full bg-primary p-7 text-center text-primary-foreground shadow-sm">
                <span className="rounded-full bg-primary-foreground/20 px-2.5 py-0.5 text-xs font-bold">{axis.consult}</span>
                <h3 className="flex flex-col text-base leading-snug font-bold">
                  {axis.title.split(' ').map((line) => (
                    <span key={line} className="whitespace-nowrap">
                      {line}
                    </span>
                  ))}
                </h3>
                <p className="text-xs leading-relaxed font-bold">{axis.question}</p>
              </div>
              <ul className="flex flex-wrap justify-center gap-2">
                {axis.items.map((item) => (
                  <li key={item.name} className="rounded-full border border-primary/40 bg-background px-3 py-1 text-xs font-bold text-primary">
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>

            <AreaBox {...customer} className="lg:col-start-2 lg:row-start-1" />
            <AreaBox {...employee} className="lg:col-start-1 lg:row-start-3" />
            <AreaBox {...partner} className="lg:col-start-3 lg:row-start-3" />

            <ResearchNote text={researchNotes[0]} className="text-center lg:col-start-1 lg:row-start-2 lg:text-right" />
            <ResearchNote text={researchNotes[1]} className="text-center lg:col-start-3 lg:row-start-2 lg:text-left" />
          </div>
        </div>
      </div>

      <figcaption id="service-system-caption" className="sr-only">
        ウェルビーイングとサステナビリティを注力テーマに、中心の共感価値経営 方針立案ディスカッション（ユーザーリサーチ、パーパス・ブランドディスカッション、KGI・KPI立案支援）を軸として、顧客・価値づくり支援（CXコンサル）、従業員・組織づくり支援（EXコンサル）、共創・仲間づくり支援（コマーケティング・コンサル）の3つの支援を連動させる構成。海外視察などによる世界の先端アプローチの研究と、AI・データ活用の研究が、それぞれの支援を支える。
      </figcaption>
    </figure>
  )
}

export function TrialPacks() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {trialPacks.map((pack) => (
        <li key={pack.title} className="flex flex-col gap-3 border bg-background p-5">
          <span className="w-fit bg-muted px-2 py-0.5 text-xs font-bold text-primary">{pack.period}</span>
          <h3 className="leading-snug font-bold text-balance"><PhraseTitle text={pack.title} /></h3>
          <p className="text-sm leading-relaxed text-foreground/85">
            <NoOrphan>{pack.body}</NoOrphan>
          </p>
          <p className="mt-auto border-t pt-3 text-xs text-muted-foreground">費用：ご相談ください</p>
        </li>
      ))}
    </ul>
  )
}
