import { ArrowUpRight } from 'lucide-react'
import { clientVoices, newsTopics, newsTopicsUrl } from '@/lib/content'
import { getSection } from '@/lib/sitemap'
import { HeroSlider } from '@/components/sections/hero-slider'
import { CycleDiagram } from '@/components/sections/cycle-diagram'
import { NodeDiagram } from '@/components/sections/community-blocks'
import { CasesExplorer } from '@/components/sections/cases-explorer'
import { InsightsList } from '@/components/sections/insights-block'
import { ChildCards } from '@/components/site/page-shells'
import { Container, MoreButton, SectionHeading } from '@/components/site/ui-parts'

const servicePoints = [
  '生活者への「プロトタイピング検証」を通じて、事業・サービスアイデアを創造',
  '実験的アプローチを高速で繰り返し、顧客価値向上・高収益の実現をサポート',
  '事業・サービスの創造からローンチまでのプロセスを、お客様とともに現場に立って共創',
]

function HomeSection({
  id,
  title,
  lead,
  children,
}: {
  id: string
  title: string
  lead?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-8">
      <SectionHeading id={id} title={title} lead={lead} />
      {children}
    </section>
  )
}

export default function Home() {
  const approach = getSection('approach')

  return (
    <>
      <h1 className="sr-only">株式会社NODE ― 事業・サービス創造を共創するオープンコミュニティ型ファーム</h1>
      <HeroSlider />

      <Container className="flex max-w-3xl flex-col gap-24 pt-12 pb-24">
        <HomeSection
          id="works"
          title="Our Works"
          lead="お客様とNODEコミュニティメンバーが現場でワンチームとなり、事業やサービスが生み出す価値の向上を実現する『共創型プロジェクト』の実例をご紹介します。"
        >
          <CasesExplorer limit={6} showFilter={false} />
          <MoreButton href="/lab/cases">Works - 実例</MoreButton>
        </HomeSection>

        <HomeSection
          id="service"
          title="Our Service"
          lead="「生活者に長く継続して寄り添いつづける」そんな事業やサービスを創造することで、“企業の成長”と“生活者の幸せ”を支援します。"
        >
          <ul className="flex flex-col gap-2">
            {servicePoints.map((p) => (
              <li key={p} className="flex items-start gap-3 leading-relaxed">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <ChildCards section={approach} />
          <MoreButton href={approach.href}>Service - サービス概要</MoreButton>
        </HomeSection>

        <HomeSection
          id="purpose"
          title="Our Purpose"
          lead="わが未知をゆく人と、ともにゆく。人の思いと共感が事業の成長を支える「共感価値経済圏」を、お客様とともに築いていきます。"
        >
          <div className="lg:-mx-32">
            <CycleDiagram />
          </div>
          <MoreButton href="/purpose">Purpose - パーパス</MoreButton>
        </HomeSection>

        <HomeSection
          id="community"
          title="Our Community"
          lead="お客様の事業やサービス創造に適任なプロフェッショナル人材を集めて、コミュニティを編成。NODEが全体PMとコミュニティのオーケストレーションを遂行することで、初期アイデアの創出から事業立ち上げ後の運用までのステップを一貫して伴走します。"
        >
          <div className="lg:-mx-32">
            <NodeDiagram />
          </div>
          <MoreButton href="/community">Community - コミュニティ</MoreButton>
        </HomeSection>

        <HomeSection id="voice" title="Client Voice">
          <ul className="flex flex-col gap-6">
            {clientVoices.map((v) => (
              <li key={v.name} className="flex flex-col gap-4 bg-muted p-6 md:flex-row md:gap-8">
                <div className="flex shrink-0 flex-col gap-1 md:w-52">
                  <span className="font-bold">{v.company}</span>
                  <span className="text-xs leading-relaxed text-muted-foreground">{v.title}</span>
                  <span className="text-sm font-bold">{v.name}</span>
                </div>
                <p className="text-sm leading-relaxed">{v.body}</p>
              </li>
            ))}
          </ul>
        </HomeSection>

        <HomeSection id="column" title="Column">
          <InsightsList limit={4} />
          <MoreButton href="/lab">Column - 研究・レポート</MoreButton>
        </HomeSection>

        <HomeSection id="news" title="News & Topics">
          <ul className="flex flex-col border-t">
            {newsTopics.map((n) => (
              <li key={n.title} className="border-b">
                <a
                  href={newsTopicsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1 py-4 md:flex-row md:gap-8"
                >
                  <time className="shrink-0 text-sm text-muted-foreground md:w-24">{n.date}</time>
                  <span className="text-sm leading-relaxed group-hover:text-primary group-hover:underline">{n.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex justify-center">
            <a
              href={newsTopicsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex h-10 w-full max-w-80 items-center justify-center bg-secondary px-10 text-sm text-secondary-foreground transition-opacity hover:opacity-80"
            >
              News & Topics - お知らせ
              <ArrowUpRight className="absolute right-3 size-4" aria-hidden="true" />
              <span className="sr-only">（外部サイト・新しいタブで開きます）</span>
            </a>
          </div>
        </HomeSection>
      </Container>
    </>
  )
}
