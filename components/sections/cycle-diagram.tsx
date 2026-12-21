'use client'

import { NoOrphan } from '@/components/site/ui-parts'
import { useEffect, useState } from 'react'
import { sanpoYoshiFlows, sanpoYoshiVisual } from '@/lib/content'
import { cn } from '@/lib/utils'

const C = { x: 260, y: 262 }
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
  { name: '自社・社会', en: 'COMPANY', angle: -90 },
  { name: '顧客', en: 'CUSTOMER', angle: 30 },
  { name: 'パートナー', en: 'PARTNER', angle: 150 },
]

const arcs = [
  { from: -68, to: 8, mid: -30 },
  { from: 52, to: 128, mid: 90 },
  { from: 172, to: 248, mid: 210 },
]

function SanpoYoshiSvg({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const current = sanpoYoshiFlows[active % sanpoYoshiFlows.length]
  return (
    <svg viewBox="0 0 520 520" role="img" aria-label={sanpoYoshiVisual.alt} className="h-auto w-full">
      <defs>
        <marker id="sanpo-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-primary" />
        </marker>
      </defs>

      <circle cx={C.x} cy={C.y} r={R} className="fill-none stroke-border" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx={C.x} cy={C.y} r="92" className="fill-muted" />

      {arcs.map((a, i) => (
        <path
          key={a.mid}
          d={arc(a.from, a.to)}
          className={cn('fill-none stroke-primary transition-opacity duration-500', active === i ? 'opacity-100' : 'opacity-30')}
          strokeWidth={active === i ? 4 : 2.5}
          markerEnd="url(#sanpo-arrow)"
        />
      ))}

      {arcs.map((a, i) => {
        const p = point(a.mid)
        const flow = sanpoYoshiFlows[i]
        const width = flow.label.length * 13 + 28
        return (
          <g
            key={`label-${a.mid}`}
            role="button"
            tabIndex={0}
            aria-label={`${flow.from}から${flow.to}へ：${flow.label}`}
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
              {flow.label}
            </text>
          </g>
        )
      })}

      <text x={C.x} y={C.y - 24} textAnchor="middle" className="fill-muted-foreground text-[11px] tracking-[0.2em]">
        EMPATHY VALUE
      </text>
      <text x={C.x} y={C.y + 9} textAnchor="middle" className="fill-primary text-[25px] font-bold">
        共感価値経営
      </text>
      <text x={C.x} y={C.y + 36} textAnchor="middle" className="fill-foreground text-[12px]">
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
              className={cn('transition-colors duration-500', highlighted ? 'fill-primary' : 'fill-background stroke-primary')}
              strokeWidth={highlighted ? 0 : 2}
            />
            <text
              x={p.x}
              y={p.y - 8}
              textAnchor="middle"
              className={cn('text-[10px] tracking-[0.18em] transition-colors duration-500', highlighted ? 'fill-primary-foreground' : 'fill-primary')}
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

export function CycleDiagram() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActive((a) => (a + 1) % sanpoYoshiFlows.length), 3500)
    return () => clearInterval(id)
  }, [paused])

  const select = (i: number) => {
    setActive(i)
    setPaused(true)
  }

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <figure className="mx-auto w-full max-w-md">
        {sanpoYoshiVisual.image ? (
          <img src={sanpoYoshiVisual.image || '/placeholder.svg'} alt={sanpoYoshiVisual.alt} className="h-auto w-full" />
        ) : (
          <SanpoYoshiSvg active={active} onSelect={select} />
        )}
      </figure>

      <div className="flex flex-col gap-6" aria-live="polite">
        <ol className="flex flex-col">
          {sanpoYoshiFlows.map((f, i) => (
            <li key={f.label} className="border-l-2 border-border">
              <button
                type="button"
                onClick={() => select(i)}
                aria-pressed={active === i}
                className={cn(
                  '-ml-0.5 flex w-full flex-col gap-1 border-l-2 py-3 pl-5 text-left transition-colors',
                  active === i ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100',
                )}
              >
                <span className="text-xs font-bold text-primary">{`${f.from} → ${f.to}`}</span>
                <span className="font-bold">{f.label}</span>
                <span className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="bg-secondary px-1.5 py-0.5 font-bold text-secondary-foreground">数字</span>
                  <span className="font-bold">{f.metric}</span>
                </span>
                {active === i && <span className="text-sm leading-relaxed text-muted-foreground"><NoOrphan>{f.desc}</NoOrphan></span>}
              </button>
            </li>
          ))}
        </ol>
        <p className="prose-width text-sm leading-relaxed">
          価値が巡るたびに、その成果を数字で確かめ、次の投資につなげる。社会価値（共感）と経済価値（数字）を対立させず、
          <strong className="text-primary">ひとつの循環として両立させる</strong>のが、NODEの考える<span className="whitespace-nowrap">共感価値経営です。</span>
        </p>
      </div>
    </div>
  )
}
