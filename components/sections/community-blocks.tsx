import { ArrowLeft, ArrowRight } from 'lucide-react'
import { nodeGroups, nodeSides, type NodeSide } from '@/lib/content'
import { WellbeingLabSection } from '@/components/sections/insights-block'
import { MoreButton, SubHeading } from '@/components/site/ui-parts'
import { cn } from '@/lib/utils'

const sideTone: Record<Exclude<NodeSide, 'core'>, { chip: string; text: string }> = {
  economic: { chip: 'bg-secondary text-secondary-foreground', text: 'text-secondary' },
  social: { chip: 'bg-accent text-accent-foreground', text: 'text-accent' },
}

function SideColumn({ side }: { side: 'economic' | 'social' }) {
  const meta = nodeSides[side]
  const groups = nodeGroups.filter((g) => g.side === side)
  const Arrow = side === 'economic' ? ArrowRight : ArrowLeft
  return (
    <div className={cn('flex flex-col gap-3', side === 'economic' ? 'md:items-end md:text-right' : 'md:items-start')}>
      <span className={cn('w-fit px-2 py-0.5 text-xs font-bold', sideTone[side].chip)}>{`${meta.en}｜${meta.role}`}</span>
      <p className="text-lg font-bold">{meta.label}</p>
      <ul className="flex w-full flex-col gap-2">
        {groups.map((g) => (
          <li
            key={g.id}
            className={cn(
              'flex items-center justify-between gap-3 border bg-background px-4 py-3',
              side === 'economic' ? 'md:flex-row' : 'md:flex-row-reverse',
            )}
          >
            <a href={`/community#${g.id}`} className="text-sm font-bold hover:text-primary hover:underline">
              {g.short}
            </a>
            <Arrow className={cn('hidden size-4 shrink-0 md:block', sideTone[side].text)} aria-hidden="true" />
          </li>
        ))}
      </ul>
      <p className="text-xs leading-relaxed text-muted-foreground">{meta.desc}</p>
    </div>
  )
}

export function NodeDiagram() {
  const core = nodeSides.core
  return (
    <figure className="flex flex-col gap-4">
      <div className="flex flex-col gap-8 border bg-muted p-6 md:p-10">
        <p className="text-center text-xs font-bold tracking-widest text-muted-foreground">共感価値経済圏をつくる組織体制</p>
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
          <div className="order-2 md:order-1">
            <SideColumn side="economic" />
          </div>
          <div className="relative order-1 mx-auto flex size-72 items-center justify-center rounded-full border-2 border-dashed border-primary md:order-2 md:size-80">
            <span className="absolute -top-3 bg-muted px-3 text-xs font-bold tracking-widest text-primary">OPEN NODE</span>
            <span className="absolute top-1/2 left-3 -translate-y-1/2 text-xs font-bold tracking-widest text-secondary [writing-mode:vertical-rl] md:left-4">
              経済価値
            </span>
            <span className="absolute top-1/2 right-3 -translate-y-1/2 text-xs font-bold tracking-widest text-accent [writing-mode:vertical-rl] md:right-4">
              社会価値
            </span>
            <div className="flex size-44 flex-col items-center justify-center gap-1 rounded-full bg-primary p-5 text-center text-primary-foreground md:size-48">
              <span className="text-xs font-bold tracking-widest opacity-80">CORE NODE</span>
              <span className="text-xl font-bold">{core.label}</span>
              <span className="text-xs leading-relaxed text-balance">実践の場を運営し、経済価値と社会価値の両立を担う</span>
            </div>
          </div>
          <div className="order-3">
            <SideColumn side="social" />
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 border-t border-border pt-6 text-center">
          <span className="text-xs font-bold tracking-widest text-muted-foreground">BUSINESS MARKET</span>
          <p className="text-sm leading-relaxed text-pretty">
            クライアント企業 ― このつながり全体で、NODEとともに事業の成功と社会の豊かさを目指します
          </p>
        </div>
      </div>
      <figcaption className="text-sm leading-relaxed text-pretty">
        中心にいるのは、実践の場を運営する社員＝コアノード。その周りを、経済価値の側から事業成果づくりを支える仲間と、社会価値の側から人の幸せにつながる価値づくりを支える仲間＝オープンノードが取り巻き、組織の枠を越えて一つの共感価値経済圏をつくっています。
      </figcaption>
    </figure>
  )
}

function MemberList({ members }: { members: { name: string; role: string }[] }) {
  return (
    <ul className="flex flex-col border-t">
      {members.map((m) => (
        <li key={m.name} className="flex flex-col gap-1 border-b py-4 sm:flex-row sm:gap-8">
          <span className="shrink-0 font-bold sm:w-56">{m.name}</span>
          <span className="text-sm leading-relaxed text-muted-foreground">{m.role}</span>
        </li>
      ))}
    </ul>
  )
}

function GroupBlock({ id }: { id: string }) {
  const g = nodeGroups.find((x) => x.id === id)!
  return (
    <div id={g.id} className="flex scroll-mt-24 flex-col gap-4">
      <h4 className="text-lg font-bold">{g.title}</h4>
      <p className="text-sm leading-relaxed">{g.desc}</p>
      {g.members.length > 0 && <MemberList members={g.members} />}
    </div>
  )
}

function SideSection({ side, children }: { side: NodeSide; children?: React.ReactNode }) {
  const meta = nodeSides[side]
  const chip = side === 'core' ? 'bg-primary text-primary-foreground' : sideTone[side].chip
  return (
    <section aria-labelledby={`side-${side}`} className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <span className={cn('w-fit px-2 py-0.5 text-xs font-bold', chip)}>{`${meta.en}｜${meta.role}`}</span>
        <div id={`side-${side}`}>
          <SubHeading>{meta.label}</SubHeading>
        </div>
        <p className="leading-relaxed">{meta.desc}</p>
      </div>
      {children ??
        nodeGroups
          .filter((g) => g.side === side)
          .map((g) => <GroupBlock key={g.id} id={g.id} />)}
    </section>
  )
}

export function CommunityContent() {
  return (
    <>
      <section aria-labelledby="structure" className="flex flex-col gap-6">
        <div id="structure">
          <SubHeading>共感価値経済圏をつくるための組織体制</SubHeading>
        </div>
        <p className="leading-relaxed">
          NODEは、志を共有した仲間が集う場です。社員だけで完結せず、自社の枠組みを越えて多様な立場の人と企業が協働することで、経済価値と社会価値を両立させる実践の場をつくっています。
        </p>
        <NodeDiagram />
      </section>

      <SideSection side="core" />
      <SideSection side="economic" />
      <SideSection side="social">
        <div id="social-entrepreneurs" className="flex scroll-mt-24 flex-col gap-4">
          <h4 className="text-lg font-bold">社会起業家ネットワーク ― Well-being Lab</h4>
          <p className="text-sm leading-relaxed">{nodeGroups.find((g) => g.id === 'social-entrepreneurs')!.desc}</p>
          <WellbeingLabSection />
        </div>
        <GroupBlock id="talents" />
      </SideSection>

      <div className="flex flex-col items-center gap-4 bg-muted p-6 text-center md:p-10">
        <p className="text-lg font-bold text-balance">オープンノードとして、ともにゆく仲間を募っています</p>
        <p className="text-sm leading-relaxed text-pretty">
          顧問・客員としての参画、共創パートナーとしての協業、社会起業家としての連携など、関わり方はさまざまです。
        </p>
        <MoreButton href="/contact">参画・協業について相談する</MoreButton>
      </div>
    </>
  )
}
