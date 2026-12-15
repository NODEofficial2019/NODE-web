import { cn } from '@/lib/utils'

const R = 168
const C = { x: 240, y: 246 }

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
  { angle: -90, en: 'COMPANY', ja: '自社・社会', primary: true },
  { angle: 30, en: 'CUSTOMER', ja: '顧客', primary: false },
  { angle: 150, en: 'PARTNER', ja: 'パートナー', primary: false },
]

const flows = [
  { from: -66, to: 6, mid: -30, lines: ['共感される', '価値・体験を届ける'] },
  { from: 54, to: 126, mid: 90, lines: ['共感と推奨が', '機会を広げる'] },
  { from: 174, to: 246, mid: 210, lines: ['共創が', '新しい価値を生む'] },
]

// Pass `src` to swap the drawn diagram for a finished illustration later without touching layouts.
export function SanpoYoshiDiagram({ src, className }: { src?: string; className?: string }) {
  const label =
    '三方よしの循環図。自社・社会が顧客に共感される価値と体験を届け、顧客の共感と推奨がパートナーの機会を広げ、パートナーとの共創が自社に新しい価値をもたらす。三者が価値を循環させながら共に成長する様子。'

  if (src) {
    return <img src={src || '/placeholder.svg'} alt={label} className={cn('h-auto w-full', className)} />
  }

  return (
    <svg viewBox="0 0 480 440" role="img" aria-label={label} className={cn('h-auto w-full', className)}>
      <defs>
        <marker id="sanpo-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-primary" />
        </marker>
      </defs>

      <circle cx={C.x} cy={C.y} r={R} className="fill-none stroke-border" strokeWidth="1" strokeDasharray="2 6" />

      {flows.map((f) => (
        <path key={f.mid} d={arc(f.from, f.to)} className="fill-none stroke-primary" strokeWidth="2.5" markerEnd="url(#sanpo-arrow)" />
      ))}

      {flows.map((f) => {
        const p = point(f.mid, 118)
        return (
          <text key={f.mid} x={p.x} y={p.y - 6} textAnchor="middle" className="fill-foreground text-[12px]">
            {f.lines.map((l, i) => (
              <tspan key={l} x={p.x} dy={i === 0 ? 0 : 17}>
                {l}
              </tspan>
            ))}
          </text>
        )
      })}

      <g>
        <text x={C.x} y={C.y - 16} textAnchor="middle" className="fill-muted-foreground text-[11px] tracking-[0.2em]">
          共感価値経営
        </text>
        <text x={C.x} y={C.y + 14} textAnchor="middle" className="fill-primary text-[28px] font-bold">
          三方よし
        </text>
        <text x={C.x} y={C.y + 36} textAnchor="middle" className="fill-muted-foreground text-[11px]">
          ともに成長する循環
        </text>
      </g>

      {nodes.map((n) => {
        const p = point(n.angle)
        return (
          <g key={n.en}>
            <circle
              cx={p.x}
              cy={p.y}
              r="54"
              className={n.primary ? 'fill-primary' : 'fill-background stroke-primary'}
              strokeWidth={n.primary ? 0 : 2}
            />
            <text
              x={p.x}
              y={p.y - 6}
              textAnchor="middle"
              className={cn('font-condensed text-[11px] tracking-[0.18em]', n.primary ? 'fill-primary-foreground' : 'fill-primary')}
            >
              {n.en}
            </text>
            <text
              x={p.x}
              y={p.y + 16}
              textAnchor="middle"
              className={cn('text-[16px] font-bold', n.primary ? 'fill-primary-foreground' : 'fill-foreground')}
            >
              {n.ja}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
