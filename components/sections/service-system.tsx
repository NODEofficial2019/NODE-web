import { ArrowDown } from 'lucide-react'
import { researchFoundation, serviceMenus, trialPacks } from '@/lib/content'
import { NoOrphan } from '@/components/site/ui-parts'

function PhraseTitle({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((part, i) => (
        <span key={part} className="inline-block">
          {i > 0 && '\u00a0'}
          {part}
        </span>
      ))}
    </>
  )
}

function MenuItems({ items, inverted = false }: { items: string[]; inverted?: boolean }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm leading-relaxed">
          <span
            aria-hidden="true"
            className={`mt-2 size-1.5 shrink-0 ${inverted ? 'bg-primary-foreground' : 'bg-primary'}`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function ServiceSystem() {
  const [axis, ...areas] = serviceMenus
  return (
    <figure aria-labelledby="service-system-caption" className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 border-2 border-primary bg-background p-5 md:flex-row md:items-center md:gap-8 md:p-6">
        <div className="flex shrink-0 flex-col gap-1 md:w-56">
          <span className="text-xs font-bold text-primary">{researchFoundation.label}</span>
          <span className="text-xl font-bold">{researchFoundation.title}</span>
        </div>
        <p className="text-sm leading-relaxed">
          <NoOrphan>{researchFoundation.body}</NoOrphan>
        </p>
      </div>

      <div aria-hidden="true" className="flex justify-center text-primary">
        <ArrowDown className="size-5" />
      </div>

      <div className="flex flex-col gap-4 bg-primary p-5 text-primary-foreground md:flex-row md:gap-8 md:p-6">
        <div className="flex shrink-0 flex-col gap-1 md:w-56">
          <span className="text-xs font-bold opacity-90">{`${axis.no}｜${axis.role}`}</span>
          <h3 className="text-lg leading-snug font-bold text-balance"><PhraseTitle text={axis.title} /></h3>
          {axis.question && (
            <p className="mt-2 border-l-2 border-primary-foreground/60 pl-3 text-sm leading-relaxed font-bold">
              {axis.question}
            </p>
          )}
        </div>
        <MenuItems items={axis.items} inverted />
      </div>

      <div aria-hidden="true" className="flex justify-center text-primary">
        <ArrowDown className="size-5" />
      </div>

      <ul className="grid gap-3 md:grid-cols-3">
        {areas.map((area) => (
          <li key={area.no} className="flex flex-col gap-4 border bg-background p-5">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-primary">{`${area.no}｜${area.role}`}</span>
              <h3 className="text-lg leading-snug font-bold text-balance"><PhraseTitle text={area.title} /></h3>
            </div>
            <MenuItems items={area.items} />
          </li>
        ))}
      </ul>

      <figcaption id="service-system-caption" className="sr-only">
        ユーザーリサーチを起点に、方針立案ディスカッションを全支援の軸とし、その下に顧客・価値づくり、従業員・組織づくり、共創・仲間づくりの3つの支援領域が並ぶサービス体系。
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
