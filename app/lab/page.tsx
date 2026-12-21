import type { Metadata } from 'next'
import { getSection } from '@/lib/sitemap'
import { caseOrigins, cases, type CaseOrigin } from '@/lib/content'
import { SectionIndex } from '@/components/site/page-shells'
import { CasePickup, OriginTag } from '@/components/sections/home-blocks'
import { InsightsList, WellbeingLabSection } from '@/components/sections/insights-block'
import { LabTabs } from '@/components/sections/lab-tabs'
import { NewsTopics } from '@/components/sections/news-topics'
import { MoreButton, NoOrphan, TextLink } from '@/components/site/ui-parts'

const section = getSection('lab')

export const metadata: Metadata = {
  title: `${section.label} ― ${section.ja} | 株式会社NODE`,
  description: section.lead,
}

const insightTypes = ['ジェイソンレポート', '海外視察レポート', '共同研究', '登壇・調査発表']
const dialogueTypes = [
  { title: '有識者対談', body: '共感価値経営の考え方を、有識者と語り合います。' },
  { title: '支援企業対談', body: '実装の現場で何が起きたのかを、支援企業と振り返ります。' },
]

function PanelIntro({ children }: { children: string }) {
  return (
    <p className="prose-width leading-8">
      <NoOrphan>{children}</NoOrphan>
    </p>
  )
}

function TypeChips({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-bold text-muted-foreground">{label}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="border px-3 py-1.5 text-sm font-bold">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function OriginGroup({ origin }: { origin: CaseOrigin }) {
  const meta = caseOrigins[origin]
  const ids = cases.filter((c) => c.origin === origin).map((c) => c.id)
  return (
    <section aria-labelledby={`origin-${origin}`} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2 border-b pb-4 md:flex-row md:items-center md:gap-4">
        <OriginTag origin={origin} />
        <h3 id={`origin-${origin}`} className="text-lg font-bold md:text-xl">
          {meta.title}
        </h3>
        <p className="text-sm text-muted-foreground">{`${meta.balance}｜${meta.desc}`}</p>
      </div>
      {ids.length > 0 ? (
        <CasePickup ids={ids} />
      ) : (
        <div className="flex flex-col gap-3 bg-muted p-6">
          <p className="text-sm leading-relaxed">
            <NoOrphan>{'社会起点の事例は、現在まとめています。地域・大学との連携などの取り組みは、News でもお知らせしています。'}</NoOrphan>
          </p>
          <TextLink href="/contact">取り組みについて問い合わせる</TextLink>
        </div>
      )}
    </section>
  )
}

export default function LabIndex() {
  const panels = [
    {
      id: 'cases',
      label: 'Cases',
      ja: '事例',
      content: (
        <>
          <PanelIntro>
            {'社会価値と経済価値のどちらから始めたかで、2つの切り口に分けています。既存の事業に社会価値を組み込む「事業起点」と、社会活動を続けられる収益モデルへ変える「社会起点」です。'}
          </PanelIntro>
          <OriginGroup origin="economic" />
          <OriginGroup origin="social" />
          <MoreButton href="/lab/cases">事例一覧を見る</MoreButton>
        </>
      ),
    },
    {
      id: 'insights',
      label: 'Insights',
      ja: '研究・調査',
      content: (
        <>
          <PanelIntro>{'人と市場の変化を調べ、共感価値経済圏の成功パターンを言葉にしていきます。'}</PanelIntro>
          <TypeChips label="研究・調査の種類" items={insightTypes} />
          <InsightsList excludeKinds={['対談']} />
          <MoreButton href="/lab/insights">研究・レポートを見る</MoreButton>
        </>
      ),
    },
    {
      id: 'dialogue',
      label: 'Dialogue',
      ja: '対談',
      content: (
        <>
          <PanelIntro>{'考え方を語る対談と、実装を語る対談の2つがあります。'}</PanelIntro>
          <ul className="grid gap-4 md:grid-cols-2">
            {dialogueTypes.map((type) => (
              <li key={type.title} className="flex flex-col gap-2 bg-muted p-5">
                <h3 className="font-bold text-primary">{type.title}</h3>
                <p className="text-sm leading-relaxed">{type.body}</p>
              </li>
            ))}
          </ul>
          <InsightsList kinds={['対談']} />
        </>
      ),
    },
    {
      id: 'news',
      label: 'News',
      ja: 'お知らせ',
      content: (
        <>
          <PanelIntro>{'イベント登壇やプレスリリースなど、NODEの最新のお知らせです。'}</PanelIntro>
          <NewsTopics />
        </>
      ),
    },
  ]

  return (
    <SectionIndex section={section} hideCards>
      <LabTabs panels={panels} />
      <WellbeingLabSection />
    </SectionIndex>
  )
}
