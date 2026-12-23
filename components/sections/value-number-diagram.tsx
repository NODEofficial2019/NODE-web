'use client'

import { useEffect, useState } from 'react'
import { NoOrphan } from '@/components/site/ui-parts'
import { cn } from '@/lib/utils'

const steps = [
  {
    label: 'ユーザーリサーチ',
    title: '共感の源泉を捉える',
    desc: 'スローガンを掲げるだけでは共感は生まれません。顧客・社員の繊細な気持ちの機微をユーザーリサーチで言語化し、両者が同じ問いや景色を共有できる状態をつくる。それが、共感とクイックウィン（数値成果）のスタート地点になります。',
  },
  {
    label: '社員 × 生活者',
    title: '共感と共創の小さな起点',
    desc: '同じ景色を共有した「変革を志す社員」と、社会的な意義を求める「生活者」が働きかけ合い、共感と賛同による共創の取り組みを始めます。',
  },
  {
    label: 'クイックウィン',
    title: '「数値成果（経済価値）」の実証',
    desc: '綺麗事の共感で終わらせず、顧客と従業員の価値づくりを通じて、まずは目に見える「数値成果＝経済価値（クイックウィン）」を生み出します。',
  },
  {
    label: '経営陣・他の社員',
    title: '納得による全社変革への伴走',
    desc: '数値成果という確かな事実が経営陣や他の社員を動かし、組織全体の本格的な投資・変革へとつながり、さらなる変革者が生まれる循環が回り始めます。',
  },
]

const diagramAlt =
  '共感価値経営の循環図。起点は共感の源泉であるユーザーリサーチで、人の心の機微を捉える洞察が変革を志す社員と生活者の両方に届く。社員と生活者が共感・働きかけ、共感・賛同・共創で結び合い、その共創から数値成果＝経済価値（クイックウィン）が生まれる。成果を見た経営陣・他の社員が組織として動き出し、組織全体へ拡大・再投資されて、再び変革を志す社員へ循環する。生活者の側からは社会へと広がっていく。'

function Pill({
  x,
  y,
  text,
  active,
  tone = 'primary',
}: {
  x: number
  y: number
  text: string
  active: boolean
  tone?: 'primary' | 'accent'
}) {
  const width = text.length * 12.5 + 28
  return (
    <g>
      <rect
        x={x - width / 2}
        y={y - 14}
        width={width}
        height="28"
        rx="14"
        strokeWidth="1.5"
        className={cn(
          'transition-colors duration-500',
          tone === 'accent'
            ? active
              ? 'fill-wll-accent stroke-wll-accent'
              : 'fill-background stroke-wll-accent'
            : active
              ? 'fill-primary stroke-primary'
              : 'fill-background stroke-primary/40',
        )}
      />
      <text
        x={x}
        y={y + 4.5}
        textAnchor="middle"
        className={cn(
          'text-[12.5px] font-bold transition-colors duration-500',
          tone === 'accent' ? 'fill-foreground' : active ? 'fill-primary-foreground' : 'fill-primary',
        )}
      >
        {text}
      </text>
    </g>
  )
}

function Node({
  cx,
  cy,
  r = 72,
  name,
  sub,
  active,
}: {
  cx: number
  cy: number
  r?: number
  name: string
  sub: [string, string]
  active: boolean
}) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        strokeWidth={active ? 0 : 2}
        className={cn('transition-colors duration-500', active ? 'fill-primary' : 'fill-background stroke-primary')}
      />
      <text
        x={cx}
        y={cy - 10}
        textAnchor="middle"
        className={cn('text-[16px] font-bold transition-colors duration-500', active ? 'fill-primary-foreground' : 'fill-foreground')}
      >
        {name}
      </text>
      {sub.map((line, i) => (
        <text
          key={line}
          x={cx}
          y={cy + 14 + i * 15}
          textAnchor="middle"
          className={cn(
            'text-[10.5px] transition-colors duration-500',
            active ? 'fill-primary-foreground' : 'fill-muted-foreground',
          )}
        >
          {line}
        </text>
      ))}
    </g>
  )
}

function Tag({ x, y, text }: { x: number; y: number; text: string }) {
  const width = text.length * 11 + 20
  return (
    <g>
      <rect x={x - width / 2} y={y - 11} width={width} height="22" rx="4" className="fill-muted stroke-border" strokeWidth="1" />
      <text x={x} y={y + 4} textAnchor="middle" className="fill-muted-foreground text-[11px] font-bold">
        {text}
      </text>
    </g>
  )
}

function ResearchSource({ active }: { active: boolean }) {
  return (
    <g>
      <rect
        x="110"
        y="10"
        width="340"
        height="66"
        rx="33"
        strokeWidth="2"
        className={cn('transition-colors duration-500', active ? 'fill-primary stroke-primary' : 'fill-background stroke-primary')}
      />
      <text
        x="280"
        y="39"
        textAnchor="middle"
        className={cn('text-[15px] font-bold transition-colors duration-500', active ? 'fill-primary-foreground' : 'fill-primary')}
      >
        共感の源泉｜ユーザーリサーチ
      </text>
      <text
        x="280"
        y="59"
        textAnchor="middle"
        className={cn('text-[11px] transition-colors duration-500', active ? 'fill-primary-foreground' : 'fill-muted-foreground')}
      >
        人の心の機微を捉える洞察
      </text>
    </g>
  )
}

function CycleSvg({ active }: { active: number }) {
  const s0 = active === 0
  const s1 = active === 1
  const s2 = active === 2
  const s3 = active === 3
  const arrow = (on: boolean) => cn('fill-none stroke-primary transition-opacity duration-500', on ? 'opacity-100' : 'opacity-30')

  return (
    <svg viewBox="0 0 560 600" role="img" aria-label={diagramAlt} className="h-auto w-full">
      <defs>
        <marker id="qw-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-primary" />
        </marker>
      </defs>

      <ResearchSource active={s0} />
      <path d="M 210 78 Q 180 120 176 178" strokeWidth={s0 ? 4.5 : 3} markerEnd="url(#qw-arrow)" className={arrow(s0)} />
      <path d="M 350 78 Q 380 120 384 178" strokeWidth={s0 ? 4.5 : 3} markerEnd="url(#qw-arrow)" className={arrow(s0)} />
      <text x="280" y="132" textAnchor="middle" className="fill-primary text-[11px] font-bold">
        機微を言語化し、同じ景色を共有
      </text>

      <g transform="translate(0 100)">
      <path d="M 208 112 Q 280 60 352 112" strokeWidth={s1 ? 4 : 2.5} markerEnd="url(#qw-arrow)" className={arrow(s1)} />
      <path d="M 352 188 Q 280 240 208 188" strokeWidth={s1 ? 4 : 2.5} markerEnd="url(#qw-arrow)" className={arrow(s1)} />
      <path d="M 472 96 L 516 56" strokeWidth="2.5" strokeDasharray="4 4" markerEnd="url(#qw-arrow)" className={arrow(s1)} />
      <text x="500" y="40" textAnchor="middle" className="fill-primary text-[11px] font-bold">
        社会へ広がる
      </text>

      <path d="M 280 238 L 280 326" strokeWidth={s2 ? 7 : 5} markerEnd="url(#qw-arrow)" className={arrow(s2)} />
      <path d="M 212 400 Q 64 390 92 214" strokeWidth={s3 ? 7 : 5} markerEnd="url(#qw-arrow)" className={arrow(s3)} />

      <Node cx={140} cy={150} name="変革を志す社員" sub={['経済価値の追求だけでは', '限界を感じている']} active={s1} />
      <Node cx={420} cy={150} name="生活者（顧客）" sub={['今の暮らしだけでなく、', '社会に貢献したい']} active={s1} />
      <Node cx={280} cy={406} name="経営陣・他の社員" sub={['確かな成果を見て納得し、', '組織として動き出す']} active={s3} />

      <Pill x={280} y={74} text="共感・働きかけ" active={s1} />
      <Pill x={280} y={226} text="共感・賛同・共創" active={s1} />
      <Tag x={140} y={244} text="従業員の価値づくり" />
      <Tag x={420} y={244} text="顧客価値づくり" />
      <Pill x={280} y={286} text="数値成果 ＝ 経済価値（クイックウィン）" active={s2} tone="accent" />
      <Pill x={96} y={330} text="組織全体へ拡大・再投資" active={s3} />
      </g>
    </svg>
  )
}

export function ValueNumberDiagram() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 4000)
    return () => clearInterval(id)
  }, [paused])

  const select = (i: number) => {
    setActive(i)
    setPaused(true)
  }

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
      <figure className="mx-auto w-full max-w-xl">
        <CycleSvg active={active} />
      </figure>

      <ol className="flex flex-col" aria-label="循環の4ステップ">
        {steps.map((s, i) => (
          <li key={s.label} className="border-l-2 border-border">
            <button
              type="button"
              onClick={() => select(i)}
              aria-pressed={active === i}
              className={cn(
                '-ml-0.5 flex w-full flex-col gap-1.5 border-l-2 py-4 pl-6 text-left transition-colors',
                active === i ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100',
              )}
            >
              <span className="text-xs font-bold text-primary">{`STEP ${i + 1}｜${s.label}`}</span>
              <span className="text-lg leading-snug font-bold">{s.title}</span>
              {active === i && (
                <span className="phrase-break text-sm leading-7 text-foreground/85">
                  <NoOrphan>{s.desc}</NoOrphan>
                </span>
              )}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
