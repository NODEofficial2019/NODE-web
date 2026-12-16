import { HeroSlider } from '@/components/sections/hero-slider'
import { CycleDiagram } from '@/components/sections/cycle-diagram'
import { NewsTopics } from '@/components/sections/news-topics'
import { ClientVoice } from '@/components/sections/client-voice'
import { ContentBlock, Container, MoreButton, SectionHeading } from '@/components/site/ui-parts'

export default function Home() {
  return (
    <>
      <h1 className="sr-only">株式会社NODE ― 共感価値経営を支援する、オープンコミュニティ型ファーム</h1>
      <HeroSlider />

      <Container className="flex flex-col gap-24 py-16 md:gap-32 md:py-24">
        <section aria-labelledby="news" className="flex flex-col gap-10 md:gap-12">
          <SectionHeading id="news" title="News & Topics" sub="お知らせ" />
          <NewsTopics />
        </section>

        <section aria-labelledby="about" className="flex flex-col gap-12 md:gap-16">
          <SectionHeading id="about" title="About" sub="NODEについて" />

          <div className="flex flex-col items-center gap-8">
            <p className="text-sm font-bold tracking-wide text-primary">
              共感価値経営を支援する、オープンコミュニティ型ファーム
            </p>
            <p className="text-center text-2xl leading-snug font-bold md:text-4xl md:leading-snug">
              <span className="inline-block">合理性が</span>
              <span className="inline-block">コモディティ化する時代、</span>
              <br />
              <span className="inline-block">経営の要は</span>
              <span className="inline-block">「人の心」に</span>
              <span className="inline-block">戻ってくる。</span>
            </p>
            <ContentBlock className="w-full max-w-3xl items-center text-center">
              <p className="text-xl leading-snug font-bold text-primary md:text-2xl">
                <span className="inline-block">わが未知をゆく人と、</span>
                <span className="inline-block">ともにゆく</span>
              </p>
              <p className="text-sm leading-relaxed">ともにゆく先は、共感価値経済圏。</p>
            </ContentBlock>
          </div>

          <div className="flex flex-col gap-8">
            <div className="flex flex-col items-center gap-3 text-center">
              <h3 className="text-xl leading-snug font-bold text-balance md:text-2xl">NODEが目指す「共感価値経営」とは</h3>
              <p className="prose-width text-sm leading-7 text-pretty text-foreground/85 md:text-base">
                企業の思いに共感した顧客・パートナー・社会が、ともに価値を生み、広げ、次の共感と収益へと循環させていく経営です。
              </p>
            </div>
            <CycleDiagram />
          </div>

          <MoreButton href="/purpose">共感価値経営について詳しく</MoreButton>
        </section>

        <section aria-labelledby="voice" className="flex flex-col gap-10 md:gap-12">
          <SectionHeading id="voice" title="Client Voice" sub="お客さまの声" />
          <ClientVoice />
        </section>
      </Container>
    </>
  )
}
