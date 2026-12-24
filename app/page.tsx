import { HeroSlider } from '@/components/sections/hero-slider'
import { NewsTopics } from '@/components/sections/news-topics'
import { ClientVoice } from '@/components/sections/client-voice'
import { Container, MoreButton, SectionHeading } from '@/components/site/ui-parts'

export default function Home() {
  return (
    <>
      <h1 className="sr-only">株式会社NODE ― 社会価値と経済価値の両立をデザインする、共感価値経営の伴走ファーム</h1>
      <HeroSlider />

      <Container className="py-20 md:py-28">
        <section aria-labelledby="news" className="flex flex-col gap-10 md:gap-12">
          <SectionHeading id="news" title="News & Topics" sub="お知らせ" />
          <NewsTopics />
        </section>
      </Container>

      <div className="border-t">
        <Container className="py-20 md:py-28">
          <section aria-labelledby="about" className="flex flex-col gap-10 md:gap-12">
            <SectionHeading id="about" title="About" sub="NODEについて" />
            <div className="flex flex-col items-center gap-6 text-center">
              <p className="text-2xl leading-snug font-bold text-primary md:text-3xl">
                <span className="inline-block">わが未知をゆく人と、</span>
                <span className="inline-block">共にゆく</span>
              </p>
              <p className="text-xl leading-snug font-bold text-balance md:text-2xl">
                <span className="inline-block">社会価値と経済価値を、</span>
                <span className="inline-block">どう両立するか。</span>
              </p>
              <p className="prose-width leading-8 text-pretty">
                NODEは「共感価値経営」の伴走者です。 経済価値と社会価値の両輪をマネジメントし、
                <br />
                正解を納品するのではなく、クライアントが自走できる状態を共に創ります。
              </p>
            </div>
            <MoreButton href="/purpose/purpose">NODEについて詳しく</MoreButton>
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
