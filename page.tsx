import type { Metadata } from 'next'
import { companyProfile, mvv } from '@/lib/content'
import { Container, PageBanner, PageTitle, SectionHeading } from '@/components/site/ui-parts'

export const metadata: Metadata = {
  title: 'About ― 会社概要 | 株式会社NODE',
  description: '株式会社NODEのビジョン・ミッション・カルチャー、代表メッセージ、会社概要。',
}

export default function AboutPage() {
  return (
    <>
      <PageBanner en="About" sub="NODEについて" image="/images/banner-about.jpeg" />
      <Container className="flex flex-col gap-16 py-14">
        <PageTitle title="NODEについて" />

        <section className="flex flex-col gap-8">
          <SectionHeading title="MVV" sub="大切にしていること" />
          <ul className="flex flex-col gap-8">
            {mvv.map((m) => (
              <li key={m.label} className="flex flex-col gap-3">
                <span className="text-sm font-bold text-primary">{m.label}</span>
                <h3 className="text-xl font-bold text-balance">{m.title}</h3>
                <p className="leading-relaxed">{m.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-8">
          <SectionHeading title="Message" sub="代表メッセージ" />
          <p className="leading-relaxed">
            CX/DXの鍵は、デジタル技術もありますが、それ以上に人の思いが重要です。経営者、働いている人々、そしてパートナー会社の方々の「この会社を良い会社にしたい」「もっとお客さまに喜んでほしい」という思いが原動力となり、チームで邁進できたとき、はじめて企業変革へとつながると感じています。
          </p>
          <p className="text-sm text-right">代表取締役 金 均（こん ひとし）</p>
        </section>

        <section className="flex flex-col gap-8">
          <SectionHeading title="Company" sub="会社概要" />
          <dl className="flex flex-col border-t">
            {companyProfile.map((row) => (
              <div key={row.term} className="flex flex-col gap-1 border-b py-4 md:flex-row md:gap-10">
                <dt className="shrink-0 text-sm font-bold md:w-40">{row.term}</dt>
                <dd className="text-sm leading-relaxed">{row.desc}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>
    </>
  )
}
