import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  internStories,
  membersSourceUrl,
  nodeGroups,
  nodeSides,
  type NodeMember,
  type NodeSide,
} from '@/lib/content'
import { WellbeingLabSection } from '@/components/sections/insights-block'
import { MoreButton, SubHeading, TextLink, NoOrphan, Phrases } from '@/components/site/ui-parts'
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
      <p className="text-lg font-bold">
        <Phrases text={meta.label} />
      </p>
      <ul className="flex w-full flex-col gap-2">
        {groups.map((g) => (
          <li key={g.id}>
            <a
              href={`/community#${g.id}`}
              className={cn(
                'flex items-center justify-between gap-3 border bg-background px-4 py-3 transition-colors hover:border-primary',
                side === 'social' && 'md:flex-row-reverse',
              )}
            >
              <span className="text-sm font-bold">{g.short}</span>
              <Arrow className={cn('hidden size-4 shrink-0 md:block', sideTone[side].text)} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <p className="text-xs leading-relaxed text-muted-foreground"><NoOrphan>{meta.desc}</NoOrphan></p>
    </div>
  )
}

export function NodeDiagram() {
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
            <a
              href="/community#management"
              className="flex size-44 flex-col items-center justify-center gap-1 rounded-full bg-primary p-5 text-center text-primary-foreground transition-opacity hover:opacity-90 md:size-48"
            >
              <span className="text-xs font-bold tracking-widest opacity-80">CORE NODE</span>
              <span className="text-xl font-bold">コアノード</span>
              <span className="text-xs leading-relaxed text-balance">実践の場を運営し、経済価値と社会価値の両立を担う</span>
            </a>
          </div>
          <div className="order-3">
            <SideColumn side="social" />
          </div>
        </div>
        <div aria-hidden="true" className="flex justify-center text-primary">
          <ArrowDown className="size-5" />
        </div>
        <div className="flex flex-col items-center gap-2 border-2 border-secondary bg-background px-5 py-5 text-center">
          <span className="text-xs font-bold tracking-widest text-muted-foreground">BUSINESS MARKET</span>
          <p className="text-lg font-bold">クライアント企業</p>
          <p className="text-sm leading-relaxed text-pretty">このつながり全体で、事業の成功と社会の豊かさを目指します。</p>
        </div>
      </div>
      <figcaption className="text-sm leading-relaxed text-pretty">
        中心にいるのは、実践の場を運営するCore NODE。左側に経済価値を支える仲間（顧問・客員、共創パートナー企業）、右側に社会価値を支える仲間（Well-living Lab、インターン・学生）が集まり、組織の枠を越えてクライアント企業の事業を支えています。
      </figcaption>
    </figure>
  )
}

function InterviewCard({ href, children }: { href?: string; children: React.ReactNode }) {
  if (!href) return <div className="flex w-full flex-col gap-4">{children}</div>
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full flex-col gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      {children}
      <span className="sr-only">（インタビュー記事を新しいタブで開きます）</span>
    </a>
  )
}

function InterviewImage({ src, alt, ratio }: { src: string; alt: string; ratio: string }) {
  return (
    <div className={cn('w-full overflow-hidden bg-muted', ratio)}>
      <img
        src={src || '/placeholder.svg'}
        alt={alt}
        className="size-full object-cover transition-[transform,opacity] duration-300 group-hover:scale-105 group-hover:opacity-90 motion-reduce:transition-none"
      />
    </div>
  )
}

function InterviewQuote({ linked, children }: { linked: boolean; children: string }) {
  return (
    <p
      className={cn(
        'phrase-break text-sm leading-7 font-bold text-primary',
        linked && 'underline-offset-4 group-hover:underline',
      )}
    >
      {children}
    </p>
  )
}

function CoreMemberGrid({ members }: { members: NodeMember[] }) {
  const ordered = [...members.filter((m) => m.photo), ...members.filter((m) => !m.photo)]
  return (
    <ul className="grid max-w-[696px] grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:gap-y-14">
      {ordered.map((m) => (
        <li key={m.name} className="flex">
          <InterviewCard href={m.interview}>
            {m.photo ? (
              <InterviewImage src={m.photo} alt={`${m.name}の写真`} ratio="aspect-[4/3]" />
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center bg-muted" aria-hidden="true">
                <img src="/images/logo.svg" alt="" className="h-4 w-auto opacity-80" />
              </div>
            )}
            <div className="flex flex-col gap-1">
              {m.quote && <InterviewQuote linked={!!m.interview}>{m.quote}</InterviewQuote>}
              <p className="text-sm font-bold">{m.name}</p>
              <p className="text-sm leading-7">
                <Phrases text={m.role} />
              </p>
            </div>
          </InterviewCard>
        </li>
      ))}
    </ul>
  )
}

function MemberList({ members }: { members: NodeMember[] }) {
  return (
    <ul className="flex flex-col border-t">
      {members.map((m) => (
        <li key={m.name} className="flex flex-col gap-1 border-b py-4 sm:flex-row sm:gap-8">
          <span className="shrink-0 font-bold sm:w-72">{m.name}</span>
          <span className="text-sm leading-relaxed text-muted-foreground">
            <Phrases text={m.role} />
          </span>
        </li>
      ))}
    </ul>
  )
}

function GroupBlock({ id }: { id: string }) {
  const g = nodeGroups.find((x) => x.id === id)!
  const hasPhotos = g.members.some((m) => m.photo)
  return (
    <div id={g.id} className="flex scroll-mt-24 flex-col gap-5">
      <h4 className="text-lg font-bold">{g.title}</h4>
      <p className="prose-width text-sm leading-relaxed"><NoOrphan>{g.desc}</NoOrphan></p>
      {g.members.length > 0 &&
        (g.side === 'core' ? (
          <CoreMemberGrid members={g.members} />
        ) : hasPhotos ? (
          <CoreMemberGrid members={g.members} />
        ) : (
          <MemberList members={g.members} />
        ))}
    </div>
  )
}

function SideSection({ side, children }: { side: NodeSide; children: React.ReactNode }) {
  const meta = nodeSides[side]
  const chip = side === 'core' ? 'bg-primary text-primary-foreground' : sideTone[side].chip
  return (
    <section aria-labelledby={`side-${side}`} className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <span className={cn('w-fit px-2 py-0.5 text-xs font-bold', chip)}>{`${meta.en}｜${meta.role}`}</span>
        <div id={`side-${side}`}>
          <SubHeading>{meta.label}</SubHeading>
        </div>
        <p className="prose-width leading-8"><NoOrphan>{meta.desc}</NoOrphan></p>
      </div>
      {children}
    </section>
  )
}

function InternCohorts() {
  return (
    <ul className="grid max-w-[696px] grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:gap-y-14">
      {internStories.map((s) => (
        <li key={s.image} className="flex">
          <InterviewCard href={s.href}>
            <InterviewImage
              src={s.image}
              alt={`${s.year}年インターン生（${s.names.join('・')}）`}
              ratio="aspect-[3/2]"
            />
            <div className="flex flex-col gap-1">
              <InterviewQuote linked={!!s.href}>{`${s.title}-${s.year}`}</InterviewQuote>
              <ul className="flex flex-col">
                {s.names.map((n) => (
                  <li key={n} className="text-sm leading-7 font-bold">
                    {n}
                  </li>
                ))}
              </ul>
              <p className="text-sm leading-7">NODE アソシエイト</p>
            </div>
          </InterviewCard>
        </li>
      ))}
    </ul>
  )
}

export function CommunityContent() {
  const lab = nodeGroups.find((g) => g.id === 'social-entrepreneurs')!
  return (
    <>
      <section aria-labelledby="structure" className="flex flex-col gap-6">
        <div id="structure">
          <SubHeading>全体像 ― 共感価値経済圏をつくるための組織体制</SubHeading>
        </div>
        <p className="prose-width leading-8">
          <NoOrphan>{'NODEは、社員だけで完結しないOpen Community Firmです。Core NODEを中心に、経済価値を支える仲間と社会価値を支える仲間が、それぞれの役割でクライアント企業の事業を支えています。'}</NoOrphan>
        </p>
        <NodeDiagram />
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          <TextLink href="/purpose/purpose">NODEのパーパスを見る</TextLink>
          <TextLink href="/approach/how-we-work">この体制で実現する、NODE独自のアプローチ</TextLink>
        </div>
      </section>

      <SideSection side="core">
        <div id="management" className="scroll-mt-24">
          <CoreMemberGrid members={nodeGroups.filter((g) => g.side === 'core').flatMap((g) => g.members)} />
        </div>
        <a
          href={membersSourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-1 text-sm text-primary hover:underline"
        >
          メンバーインタビューを読む
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">（外部サイト・新しいタブで開きます）</span>
        </a>
      </SideSection>

      <SideSection side="economic">
        <GroupBlock id="advisors" />
        <GroupBlock id="partners" />
      </SideSection>

      <SideSection side="social">
        <div id={lab.id} className="flex scroll-mt-24 flex-col gap-5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h4 className="text-lg font-bold">{`${lab.title} ― Well-living Lab`}</h4>
          </div>
          <p className="text-sm leading-relaxed"><NoOrphan>{lab.desc}</NoOrphan></p>
          <WellbeingLabSection />
          {lab.members.length > 0 && <CoreMemberGrid members={lab.members} />}
        </div>
        <div className="flex flex-col gap-5">
          <GroupBlock id="talents" />
          <InternCohorts />
        </div>
      </SideSection>

      <div className="flex flex-col items-center gap-4 bg-muted p-6 text-center md:p-10">
        <p className="text-lg font-bold text-balance">共感価値経営を、ともに創る仲間を募っています</p>
        <p className="text-sm leading-relaxed text-pretty">
          <NoOrphan>{'社員としての参画、顧問・客員としての参画、共創パートナーとしての協業、社会起業家としての連携など、関わり方はさまざまです。'}</NoOrphan>
        </p>
        <MoreButton href="/contact">参画・協業について相談する</MoreButton>
      </div>
    </>
  )
}
