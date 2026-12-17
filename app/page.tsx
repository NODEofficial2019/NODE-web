import { HeroSlider } from '@/components/sections/hero-slider'
import { CycleDiagram } from '@/components/sections/cycle-diagram'
import { NewsTopics } from '@/components/sections/news-topics'
import { ClientVoice } from '@/components/sections/client-voice'
import { Container, MoreButton, SectionHeading } from '@/components/site/ui-parts'

export default function Home() {
  return (
    <>
      <h1 className="sr-only">株式会社NODE ― 共感価値経営を支援する、オープンコミュニティ型ファーム</h1>
      <HeroSlider />

      <Container className="py-20 md:py-28">
        <section aria-labelledby="news" className="flex flex-col gap-10 md:gap-12">
          <SectionHeading id="news" title="News & Topics" sub="お知らせ" />
          <NewsTopics />
        </section>
      </Container>

      <div className="border-t">
        <Container className="py-20 md:py-28">
          <section aria-labelledby="about" className="flex flex-col gap-14 md:gap-20">
            <SectionHeading id="about" title="Purpose" sub="NODEについて" />

            <div className="flex flex-col items-center gap-6 text-center md:gap-8">
              <p className="bg-primary px-4 py-2 text-sm leading-7 font-bold tracking-wide text-primary-foreground md:text-base">
                <span className="inline-block">共感価値経営を支援する、</span>
                <span className="inline-block">オープンコミュニティ型ファーム</span>
              </p>
              <p className="text-[1.625rem] leading-snug font-bold text-balance md:text-4xl md:leading-snug lg:text-[2.75rem]">
                <span className="inline-block">合理性が</span>
                <span className="inline-block">コモディティ化する時代、</span>
                <br />
                <span className="inline-block">経営の要は</span>
                <span className="inline-block">
                  {'「'}
                  <span className="text-primary">人の心</span>
                  {'」に'}
                </span>
                <span className="inline-block">戻ってくる。</span>
              </p>
              <div className="flex w-full max-w-3xl flex-col items-center gap-3 border-y py-8 md:py-10">
                <p className="text-2xl leading-snug font-bold text-primary md:text-3xl">
                  <span className="inline-block">わが未知をゆく人と、</span>
                  <span className="inline-block">ともにゆく</span>
                </p>
                <p className="text-sm leading-7 md:text-base">
                  {'ともにゆく先は、'}
                  <span className="font-bold">共感価値経済圏</span>
                  {'。'}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-10 bg-muted px-5 py-10 md:gap-12 md:px-10 md:py-14">
              <div className="flex flex-col items-center gap-4 text-center">
                <p className="text-xs font-bold tracking-widest text-primary">WHAT WE AIM FOR</p>
                <h2 className="text-xl leading-snug font-bold text-balance md:text-3xl">
                  <span className="inline-block">NODEが目指す</span>
                  <span className="inline-block">
                    {'「'}
                    <span className="text-primary">共感価値経営</span>
                    {'」とは'}
                  </span>
                </h2>
                <p className="prose-width text-sm leading-7 text-pretty text-foreground/85 md:text-base md:leading-8">
                  企業の思いに共感した
                  <span className="font-bold text-foreground">顧客・パートナー・社会</span>
                  が、ともに価値を生み、広げ、次の共感と収益へと循環させていく経営です。
                </p>
              </div>
              <CycleDiagram />
              <MoreButton href="/purpose/purpose">共感価値経営について詳しく</MoreButton>
            </div>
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
