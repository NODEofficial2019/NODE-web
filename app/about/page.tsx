import type { Metadata } from 'next'
import { companyProfile, mvv, policies } from '@/lib/content'
import { Container, PageBanner, PageTitle, SectionHeading } from '@/components/site/ui-parts'

export const metadata: Metadata = {
  title: 'About ― NODEについて | 株式会社NODE',
  description:
    '株式会社NODEのビジョン・ミッション・カルチャー、経営ポリシー、代表メッセージ、会社概要。人と人との意思をつなぎ、社会を変える。',
}

export default function AboutPage() {
  return (
    <>
      <PageBanner en="About" sub="NODEについて" image="/images/banner-about.jpeg" />
      <Container className="flex flex-col gap-16 py-14">
        <PageTitle
          title="NODEについて"
          lead="人の幸せを目指す企業が、成果を出し続けられるように。NODEは2019年の創業以来、社会価値と経済価値を両立させる経営への変革を、企業とともに実践してきました。"
        />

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
          <SectionHeading
            title="Policy"
            sub="経営ポリシー"
            lead="自社の利益だけを中心にした経営とは決別し、社内・社外を問わず、関わるすべての人が挑み、友情を育み、魅了されるオープンなコミュニティであり続けます。"
          />
          <ul className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
            {policies.map((p) => (
              <li key={p.word} className="flex flex-col gap-3 bg-background p-5">
                <p className="text-lg font-bold">
                  <span className="text-primary">{p.word}</span>
                  {p.title}
                </p>
                <p className="text-sm leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-8">
          <SectionHeading title="Message" sub="代表メッセージ" />
          <div className="flex flex-col gap-5 leading-relaxed">
            <p className="text-xl leading-snug font-bold text-balance">
              AIが当たり前になるほど、人と人とのつながりが、企業経営の要になる。
            </p>
            <p>
              NODEは2019年の創業以来、「人と人との意思をつなぎ、社会を変える」をビジョンに、企業の変革を支援してまいりました。AIによって効率や合理性が誰にでも手に入るようになったいま、仕事における「人の価値」が改めて問われています。私たちは、お客さまと社員の思いを深く理解し、その思いが組織全体で発揮される経営の仕組みをつくることこそが、これからの企業の成長の源泉になると考えています。
            </p>
            <p>
              変革の鍵は、技術以上に人の思いです。経営者、働く人々、そしてパートナー企業の方々の「この会社を良い会社にしたい」「もっとお客さまに喜んでほしい」という思いが原動力となり、チームで邁進できたとき、はじめて企業は変わります。
            </p>
            <p>
              日本企業がパーパス経営の時代の扉を開け、新しい世代が「お金のため」だけでなく「人のため」に働くことを当たり前の選択肢として持てる時代をつくる。その道のりは決して平坦ではありませんが、それは私たちにとって営利のためではなく、存在意義そのものです。小さな、しかし粘り強い一歩を、志を同じくする皆さまとともに踏み出し続けます。
            </p>
          </div>
          <p className="text-right text-sm">代表取締役 金 均（こん ひとし）</p>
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
