import { Fragment } from 'react'
import { ArrowDown, ArrowRight, X } from 'lucide-react'
import { researchFoundation, serviceMenus, trialPacks } from '@/lib/content'
import { NoOrphan } from '@/components/site/ui-parts'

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

function FlowArrow() {
  return (
    <li aria-hidden="true" className="flex justify-center text-primary lg:items-center">
      <ArrowRight className="size-4 rotate-90 lg:rotate-0" />
    </li>
  )
}

function AreaBox({ no, title, note }: { no: string; title: string; note?: string }) {
  return (
    <div className="flex h-full flex-col gap-1 border bg-muted p-4">
      <span className="text-xs font-bold text-primary">{`支援領域 ${no}`}</span>
      <span className="leading-snug font-bold text-balance">
        <PhraseTitle text={title} />
      </span>
      {note && <span className="text-xs leading-relaxed text-muted-foreground">{note}</span>}
    </div>
  )
}

export function ServiceSystem() {
  const [axis, ...areas] = serviceMenus
  return (
    <figure aria-labelledby="service-system-caption" className="flex flex-col border border-primary">
      <div className="bg-foreground px-5 py-3 text-center text-sm font-bold text-background">
        主軸 ― ウェルビーイング × サステナビリティを、経済価値に変えていく
      </div>

      <div className="flex flex-col gap-6 p-5 md:p-8">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold text-primary">注力テーマ（何を実現するか）</p>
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
          <span className="flex size-9 items-center justify-center rounded-full border border-primary text-primary">
            <ArrowDown className="size-4" />
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold text-primary">支援領域（テーマを実現する手段）</p>
          <ol className="grid gap-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)_auto_minmax(0,1.35fr)] lg:items-stretch">
            <li className="lg:self-center">
              <AreaBox no="1" title={researchFoundation.title} note={researchFoundation.label} />
            </li>
            <FlowArrow />
            <li className="lg:self-center">
              <AreaBox no="2" title={axis.title} note={axis.question} />
            </li>
            <FlowArrow />
            <li>
              <ul className="flex h-full flex-col gap-2">
                {areas.map((area, i) => (
                  <li key={area.no}>
                    <AreaBox no={String(i + 3)} title={area.title} note={area.role} />
                  </li>
                ))}
              </ul>
            </li>
          </ol>
        </div>
      </div>

      <figcaption id="service-system-caption" className="sr-only">
        注力テーマであるウェルビーイングとサステナビリティを実現するために、ユーザーリサーチから方針立案ディスカッションへ進み、顧客・価値づくり、従業員・組織づくり、共創・仲間づくりの3つの支援領域につなげる構成。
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
