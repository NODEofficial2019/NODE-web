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

function AreaBox({ title, role, items }: { title: string; role: string; items: string[] }) {
  return (
    <div className="flex h-full flex-col gap-3 border bg-muted p-4 md:p-5">
      <span className="text-xs font-bold text-primary">{role}</span>
      <span className="text-lg leading-snug font-bold text-balance">
        <PhraseTitle text={title} />
      </span>
      <ul className="flex flex-col gap-2 border-t pt-3">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-relaxed">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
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
          <span className="flex size-9 items-center justify-center rounded-full border border-primary text-primary">
            <ArrowDown className="size-4" />
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 rounded-sm border bg-muted/60 p-4 md:flex-row md:items-center md:justify-center md:gap-4">
            <span className="text-xs font-bold text-primary">{researchFoundation.label}</span>
            <span className="font-bold">{researchFoundation.title}</span>
            <span className="text-sm leading-relaxed text-muted-foreground">
              <NoOrphan>{researchFoundation.body}</NoOrphan>
            </span>
          </div>

          <div aria-hidden="true" className="flex justify-center text-primary">
            <ArrowDown className="size-5" />
          </div>

          <div className="flex flex-col gap-4 bg-primary p-5 text-primary-foreground md:p-7">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
              <div>
                <span className="text-xs font-bold opacity-90">方針を定める</span>
                <h3 className="mt-1 text-xl leading-snug font-bold text-balance md:text-2xl">
                  <PhraseTitle text={axis.title} />
                </h3>
              </div>
              <p className="border-l-2 border-primary-foreground/60 pl-4 text-sm leading-relaxed font-bold md:max-w-sm">
                {axis.question}
              </p>
            </div>
            <ul className="grid gap-2 border-t border-primary-foreground/30 pt-4 sm:grid-cols-3">
              {axis.items.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-primary-foreground" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div aria-hidden="true" className="flex justify-center text-primary">
          <ArrowDown className="size-5" />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold text-primary">方針を、お客さま・社員・パートナーとの取り組みへ</p>
          <ul className="grid gap-3 md:grid-cols-3">
            {areas.map((area) => (
              <li key={area.no}>
                <AreaBox title={area.title} role={area.role} items={area.items} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <figcaption id="service-system-caption" className="sr-only">
        ウェルビーイングとサステナビリティをテーマに、ユーザーリサーチで方針を深め、方針立案ディスカッションで事業の軸を定める。その方針を、お客さま・社員・パートナーとの3つの具体的な支援へ展開する構成。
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
