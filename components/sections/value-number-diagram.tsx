import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react'

type ValueBox = { title: string; current: string; next: string }

const economicValue: ValueBox = { title: '経済価値', current: '売上・利益・ROI', next: 'CSV（共通価値の創造）' }

const customerValue: ValueBox = { title: '顧客価値', current: 'CS・NPS', next: 'ウェルビーイング実感・パーパス共感' }

const employeeValue: ValueBox = { title: '従業員価値', current: 'eNPS', next: 'やりがい・熱狂度' }

function MetricRow({ label, value, emphasis }: { label: string; value: string; emphasis?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <span
        className={`mt-0.5 shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
          emphasis ? 'bg-primary text-primary-foreground' : 'border border-border bg-muted text-muted-foreground'
        }`}
      >
        {label}
      </span>
      <span className={`text-sm leading-relaxed ${emphasis ? 'font-bold text-foreground' : 'text-muted-foreground'}`}>
        {value.split('・').map((part, i, parts) => (
          <span key={part} className="inline-block">
            {part}
            {i < parts.length - 1 && '・'}
          </span>
        ))}
      </span>
    </div>
  )
}

function ValueCard({ box, className = '' }: { box: ValueBox; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 rounded-lg border-2 border-primary bg-background p-5 ${className}`}>
      <h3 className="border-b border-primary/30 pb-2 text-lg font-bold text-primary">{box.title}</h3>
      <MetricRow label="従来" value={box.current} />
      <span aria-hidden="true" className="pl-6 text-sm font-bold text-primary">
        ＋
      </span>
      <MetricRow label="これから" value={box.next} emphasis />
    </div>
  )
}

function ArrowLabel({ children }: { children: string }) {
  return <span className="text-xs leading-snug font-bold text-primary">{children}</span>
}

export function ValueNumberDiagram() {
  return (
    <figure aria-labelledby="value-number-caption" className="flex flex-col gap-4">
      <p className="text-center text-lg font-bold md:text-xl">価値と数字を、どう結びつけるのか</p>

      <div className="flex flex-col gap-2 md:flex-row md:gap-4">
        <span className="w-fit bg-foreground px-3 py-1 text-xs font-bold tracking-widest text-background md:w-16 md:shrink-0 md:self-stretch md:py-3 md:text-center md:[writing-mode:vertical-rl]">
          経済価値
        </span>
        <ValueCard box={economicValue} className="md:mx-auto md:w-full md:max-w-md" />
      </div>

      <div className="flex justify-center gap-10 md:gap-16" aria-hidden="true">
        <div className="flex items-center gap-2">
          <ArrowLabel>再投資</ArrowLabel>
          <ArrowDown className="size-7 text-primary" />
        </div>
        <div className="flex items-center gap-2">
          <ArrowUp className="size-7 text-primary" />
          <ArrowLabel>成果として返る</ArrowLabel>
        </div>
      </div>

      <div className="flex flex-col gap-2 md:flex-row md:gap-4">
        <span className="w-fit bg-primary px-3 py-1 text-xs font-bold tracking-widest text-primary-foreground md:w-16 md:shrink-0 md:self-stretch md:py-3 md:text-center md:[writing-mode:vertical-rl]">
          社会価値
        </span>
        <div className="grid flex-1 items-center gap-3 rounded-lg bg-primary/10 p-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:p-6">
          <ValueCard box={customerValue} />
          <div className="flex justify-center gap-6 py-1 md:flex-col md:gap-5" aria-hidden="true">
            <div className="flex flex-col items-center gap-1 text-center">
              <ArrowLabel>感謝と共感が届く</ArrowLabel>
              <ArrowRight className="size-6 rotate-90 text-primary md:rotate-0" />
            </div>
            <div className="flex flex-col items-center gap-1 text-center">
              <ArrowLeft className="size-6 rotate-90 text-primary md:rotate-0" />
              <ArrowLabel>思いのこもった体験を届ける</ArrowLabel>
            </div>
          </div>
          <ValueCard box={employeeValue} />
        </div>
      </div>

      <div className="flex flex-col gap-2 md:flex-row md:gap-4">
        <span aria-hidden="true" className="hidden md:block md:w-16 md:shrink-0" />
        <div className="flex-1 bg-foreground px-5 py-4 text-center text-background">
          <span className="text-lg font-bold tracking-widest">理念・思い</span>
        </div>
      </div>

      <figcaption id="value-number-caption" className="sr-only">
        理念・思いを土台に、社会価値として顧客価値と従業員価値が互いに高め合う。顧客の感謝と共感は従業員に届き、従業員は思いのこもった体験を顧客に届ける。社会価値は経済価値（売上・利益・ROIに加え、これからはCSV）として成果に返り、経済価値は社会価値へ再投資される。
      </figcaption>
    </figure>
  )
}
