import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { pathSteps } from '@/lib/content'
import { getSection } from '@/lib/sitemap'
import { HeroSlider } from '@/components/sections/hero-slider'
import { CycleDiagram } from '@/components/sections/cycle-diagram'
import { StakeholderMap } from '@/components/sections/stakeholder-map'
import { NodeDiagram } from '@/components/sections/community-blocks'
import { CasesExplorer } from '@/components/sections/cases-explorer'
import { InsightsList } from '@/components/sections/insights-block'
import { ChildCards } from '@/components/site/page-shells'
import { ContentBlock, Container, MoreButton, SectionHeading } from '@/components/site/ui-parts'

export default function Home() {
  const purpose = getSection('purpose')
  const approach = getSection('approach')
  const lab = getSection('lab')
  const community = getSection('community')

  return (
    <>
      <HeroSlider />

      <Container className="flex flex-col gap-20 py-12">
        <section aria-labelledby="intro-title" className="flex flex-col items-center gap-8">
          <p className="text-sm font-medium text-primary">共感価値経営の実現パートナー</p>
          <h1 id="intro-title" className="text-center text-2xl leading-snug font-bold md:text-4xl md:leading-snug">
            <span className="inline-block">合理性が</span>
            <span className="inline-block">コモディティ化する時代、</span>
            <br />
            <span className="inline-block">経営の要は</span>
            <span className="inline-block">「人の心」に</span>
            <span className="inline-block">戻ってくる。</span>
          </h1>
          <div className="flex max-w-3xl flex-col gap-4 leading-relaxed text-pretty">
            <p>
              AIの進化で、効率や合理性は誰もが手に入れられるものになりました。これからの企業の差を生むのは、お客さまに「この会社が好きだ」と思われ、社員が誇りを持って働き、取引先が「ともに成長したい」と感じる、人と人との共感です。
            </p>
            <p>
              NODEは、経営者・事業責任者のパートナーとして、掲げたパーパスを売上・利益、お客さまの推奨、社員のやりがいという目に見える成果へとつなげ、社会価値と経済価値を両立させる経営への変革を、構想から自走まで伴走します。
            </p>
          </div>
          <ContentBlock className="w-full max-w-3xl items-center text-center">
            <p className="text-xl font-bold text-primary md:text-2xl">わが未知をゆく人と、ともにゆく</p>
            <p className="text-sm leading-relaxed text-pretty">
              ともにゆく先は、人の思いと共感が事業の成長を支える「共感価値経済圏」。
            </p>
          </ContentBlock>

          <nav aria-label="共感経路" className="w-full">
            <ol className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
              {pathSteps.map((s) => (
                <li key={s.step} className="flex bg-background">
                  <Link href={s.href} className="group flex w-full flex-col gap-1 p-4 hover:bg-muted">
                    <span className="text-xs text-primary">{`${s.step} ｜ ${s.label}`}</span>
                    <span className="flex items-center gap-1 font-bold group-hover:text-primary">
                      {s.verb}
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs leading-relaxed text-muted-foreground">{s.desc}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </section>

        <section aria-labelledby="purpose" className="flex flex-col gap-8">
          <SectionHeading id="purpose" title={purpose.label} sub={purpose.ja} lead={purpose.lead} />
          <CycleDiagram />
          <ChildCards section={purpose} />
          <MoreButton href={purpose.href}>{`${purpose.label} - ${purpose.ja}`}</MoreButton>
        </section>

        <section aria-labelledby="approach" className="flex flex-col gap-8">
          <SectionHeading id="approach" title={approach.label} sub={approach.ja} lead={approach.lead} />
          <StakeholderMap />
          <ChildCards section={approach} />
          <MoreButton href={approach.href}>{`${approach.label} - ${approach.ja}`}</MoreButton>
        </section>

        <section aria-labelledby="lab" className="flex flex-col gap-8">
          <SectionHeading id="lab" title={lab.label} sub={lab.ja} lead={lab.lead} />
          <h3 className="border-b-2 border-primary pb-2 text-xl font-bold">Cases</h3>
          <CasesExplorer limit={3} showFilter={false} />
          <h3 className="border-b-2 border-primary pb-2 text-xl font-bold">Insights ― 共感価値研究</h3>
          <InsightsList />
          <MoreButton href={lab.href}>{`${lab.label} - ${lab.ja}`}</MoreButton>
        </section>

        <section aria-labelledby="community" className="flex flex-col gap-8">
          <SectionHeading id="community" title={community.label} sub={community.ja} lead={community.lead} />
          <NodeDiagram />
          <MoreButton href={community.href}>{`${community.label} - ${community.ja}`}</MoreButton>
        </section>
      </Container>
    </>
  )
}
