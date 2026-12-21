'use client'

import { useEffect, useState } from 'react'
import { NoOrphan } from '@/components/site/ui-parts'
import { cn } from '@/lib/utils'

const C = { x: 260, y: 250 }
const R = 172

function point(deg: number, r = R) {
  const rad = (deg * Math.PI) / 180
  return { x: C.x + r * Math.cos(rad), y: C.y + r * Math.sin(rad) }
}

function arc(from: number, to: number) {
  const a = point(from)
  const b = point(to)
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} A ${R} ${R} 0 0 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
}

const nodes = [
  { name: '経済価値', en: 'ECONOMIC', angle: -90, economic: true },
  { name: '従業員価値', en: 'EMPLOYEE', angle: 30, economic: false },
  { name: '顧客価値', en: 'CUSTOMER', angle: 150, economic: false },
]

const flows = [
  {
    from: '経済価値',
    to: '従業員価値',
    label: '成果を再投資する',
    desc: '生まれた売上・利益を、人と組織への投資に回し、社員が誇りを持って働ける環境をつくります。',
    current: 'eNPS',
    next: 'やりがい・熱狂度',
    arc: { from: -68, to: 8, mid: -30 },
  },
  {
    from: '従業員価値',
    to: '顧客価値',
    label: '思いのこもった体験を届ける',
    desc: 'やりがいを持つ社員が、思いのこもった体験をお客さまに届けます。お客さまの感謝と共感は、また社員のやりがいに返ってきます。',
    current: 'CS・NPS',
    next: 'ウェルビーイング実感・パーパス共感',
    arc: { from: 52, to: 128, mid: 90 },
  },
  {
    from: '顧客価値',
    to: '経済価値',
    label: '共感が成果として返る',
    desc: 'お客さまの共感が、購入・継続・推奨となって、事業の成果として返ってきます。',
    current: '売上・利益・ROI',
    next: 'CSV（共通価値の創造）',
    arc: { from: 172, to: 248, mid: 210 },
  },
]

const diagramAlt =
  '共感価値経営の循環図。理念・思いを中心に、経済価値が従業員価値へ再投資され、社員が顧客に思いのこもった体験を届け、顧客の共感が経済価値として成果に返る。従業員価値と顧客価値は社会価値としてまとまり、価値と数字がひとつの循環として巡る。'

function PhraseText({ text }: { text: string }) {
  return (
    <>
      {text.split('・').map((part, i, parts) => (
        <span key={part} className="inline-block">
          {part}
          {i < parts.length - 1 && '・'}
        </span>
      ))}
    </>
  )
}

function CycleSvg({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const current = flows[active]
  return (
    <svg viewBox="0 0 520 500" role="img" aria-label={diagramAlt} className="h-auto w-full">
      <defs>
        <marker id="value-cycle-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-primary" />
        </marker>
      </defs>

      <rect x="14" y="272" width="492" height="214" rx="28" className="fill-primary/10" />
      <text x={C.x} y="476" textAnchor="middle" className="fill-primary text-[12px] font-bold tracking-[0.2em]">
        SOCIAL VALUE ｜ 社会価値
      </text>

      <circle cx={C.x} cy={C.y} r={R} className="fill-none stroke-border" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx={C.x} cy={C.y} r="92" className="fill-muted" />

      {flows.map((f, i) => (
        <path
          key={f.label}
          d={arc(f.arc.from, f.arc.to)}
          className={cn('fill-none stroke-primary transition-opacity duration-500', active === i ? 'opacity-100' : 'opacity-30')}
          strokeWidth={active === i ? 4 : 2.5}
          markerEnd="url(#value-cycle-arrow)"
        />
      ))}

      {flows.map((f, i) => {
        const p = point(f.arc.mid)
        const width = f.label.length * 13 + 28
        return (
          <g
            key={`label-${f.label}`}
            role="button"
            tabIndex={0}
            aria-label={`${f.from}から${f.to}へ：${f.label}`}
            aria-pressed={active === i}
            onClick={() => onSelect(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(i)
              }
            }}
            className="cursor-pointer outline-none focus-visible:[&>rect]:stroke-foreground"
          >
            <rect
              x={p.x - width / 2}
              y={p.y - 15}
              width={width}
              height="30"
              rx="15"
              className={cn(
                'transition-colors duration-500',
                active === i ? 'fill-primary stroke-primary' : 'fill-background stroke-primary/40',
              )}
              strokeWidth="1.5"
            />
            <text
              x={p.x}
              y={p.y + 4.5}
              textAnchor="middle"
              className={cn('text-[13px] font-bold transition-colors duration-500', active === i ? 'fill-primary-foreground' : 'fill-primary')}
            >
              {f.label}
            </text>
          </g>
        )
      })}

      <text x={C.x} y={C.y - 26} textAnchor="middle" className="fill-muted-foreground text-[11px] tracking-[0.2em]">
        PHILOSOPHY
      </text>
      <text x={C.x} y={C.y + 8} textAnchor="middle" className="fill-foreground text-[24px] font-bold">
        理念・思い
      </text>
      <text x={C.x} y={C.y + 34} textAnchor="middle" className="fill-primary text-[12px] font-bold">
        価値と数字が巡る
      </text>

      {nodes.map((n) => {
        const p = point(n.angle)
        const highlighted = n.name === current.from || n.name === current.to
        return (
          <g key={n.name}>
            <circle
              cx={p.x}
              cy={p.y}
              r="58"
              className={cn(
                'transition-colors duration-500',
                highlighted
                  ? n.economic
                    ? 'fill-secondary'
                    : 'fill-primary'
                  : n.economic
                    ? 'fill-background stroke-secondary'
                    : 'fill-background stroke-primary',
              )}
              strokeWidth={highlighted ? 0 : 2}
            />
            <text
              x={p.x}
              y={p.y - 8}
              textAnchor="middle"
              className={cn(
                'text-[10px] tracking-[0.18em] transition-colors duration-500',
                highlighted ? 'fill-primary-foreground' : n.economic ? 'fill-secondary' : 'fill-primary',
              )}
            >
              {n.en}
            </text>
            <text
              x={p.x}
              y={p.y + 15}
              textAnchor="middle"
              className={cn('text-[17px] font-bold transition-colors duration-500', highlighted ? 'fill-primary-foreground' : 'fill-foreground')}
            >
              {n.name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function ValueNumberDiagram() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setActive((a) => (a + 1) % flows.length), 3500)
    return () => clearInterval(id)
  }, [paused])

  const select = (i: number) => {
    setActive(i)
    setPaused(true)
  }

  return (
    <div className="flex flex-col gap-8">
      <p className="text-center text-lg font-bold md:text-xl">価値と数字を、どう結びつけるのか</p>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <figure className="mx-auto w-full max-w-md">
          <CycleSvg active={active} onSelect={select} />
        </figure>

        <div className="flex flex-col gap-6" aria-live="polite">
          <ol className="flex flex-col">
            {flows.map((f, i) => (
              <li key={f.label} className="border-l-2 border-border">
                <button
                  type="button"
                  onClick={() => select(i)}
                  aria-pressed={active === i}
                  className={cn(
                    '-ml-0.5 flex w-full flex-col gap-2 border-l-2 py-3 pl-5 text-left transition-colors',
                    active === i ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100',
                  )}
                >
                  <span className="text-xs font-bold text-primary">{`${f.from} → ${f.to}`}</span>
                  <span className="font-bold">{f.label}</span>
                  <span className="flex flex-col gap-1.5 text-xs">
                    <span className="flex items-start gap-2">
                      <span className="shrink-0 rounded-full border border-border bg-muted px-2 py-0.5 font-bold text-muted-foreground">従来</span>
                      <span className="pt-0.5 text-muted-foreground">
                        <PhraseText text={f.current} />
                      </span>
                    </span>
                    <span className="flex items-start gap-2">
                      <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 font-bold text-primary-foreground">これから</span>
                      <span className="pt-0.5 font-bold">
                        <PhraseText text={f.next} />
                      </span>
                    </span>
                  </span>
                  {active === i && (
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      <NoOrphan>{f.desc}</NoOrphan>
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ol>
          <p className="prose-width text-sm leading-relaxed">
            理念・思いを土台に、従業員価値と顧客価値（社会価値）が高まり、経済価値として成果に返る。その成果を再び人と組織に投資することで、
            <strong className="text-primary">価値と数字をひとつの循環として両立させる</strong>のが、NODEの考える
            <span className="whitespace-nowrap">共感価値経営です。</span>
          </p>
        </div>
      </div>
    </div>
  )
}
