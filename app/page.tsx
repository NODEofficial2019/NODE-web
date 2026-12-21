import { NewsTopics } from '@/components/sections/news-topics'
import { ClientVoice } from '@/components/sections/client-voice'
import { CasePickup, ConceptLayers, HomeHero, LatestLabReports } from '@/components/sections/home-blocks'
import { Container, MoreButton, SectionHeading } from '@/components/site/ui-parts'
import { heroCaseIds } from '@/lib/content'

export default function Home() {
  return (
    <>
      <HomeHero />

      <Container className="py-20 md:py-28">
        <section aria-labelledby="concept" className="flex flex-col gap-10 md:gap-12">
          <SectionHeading
            id="concept"
            title="Concept"
            sub="共感価値経済圏の全体像"
            lead="「共感価値経営」のCX伴走者 ― 経済価値と社会価値の両立をデザインし、共感価値経済圏を最大化する。NODEの考え方は、3つの層でできています。"
          />
          <ConceptLayers />
          <MoreButton href="/purpose/purpose">NODEのパーパスを見る</MoreButton>
        </section>
      </Container>

      <div className="border-t">
        <Container className="py-20 md:py-28">
          <section aria-labelledby="news" className="flex flex-col gap-10 md:gap-12">
            <SectionHeading id="news" title="News & Topics" sub="お知らせ" />
            <NewsTopics />
          </section>
        </Container>
      </div>

      <div className="border-t">
        <Container className="flex flex-col gap-20 py-20 md:gap-28 md:py-28">
          <section aria-labelledby="cases" className="flex flex-col gap-10 md:gap-12">
            <SectionHeading
              id="cases"
              title="Cases"
              sub="事例ピックアップ"
              lead="経済起点・社会起点の両面から、共感価値経営を実践した事例です。"
            />
            <CasePickup ids={heroCaseIds} />
            <MoreButton href="/lab/cases">事例一覧を見る</MoreButton>
          </section>

          <section aria-labelledby="lab" className="flex flex-col gap-10 md:gap-12">
            <SectionHeading id="lab" title="Lab" sub="最新レポート" />
            <LatestLabReports />
            <MoreButton href="/lab">Labを見る</MoreButton>
          </section>
        </Container>
      </div>

      <div className="bg-muted">
        <Container className="py-20 md:py-28">
          <section aria-labelledby="voice" className="flex flex-col gap-10 md:gap-12">
            <SectionHeading
              id="voice"
              title="Client Voice"
              sub="お客さまの声"
              lead="ともに事業とサービスを創ってきた、お客さま・パートナーからいただいた声をご紹介します。"
            />
            <ClientVoice />
          </section>
        </Container>
      </div>
    </>
  )
}
