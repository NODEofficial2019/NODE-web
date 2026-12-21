import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { caseOrigins, cases, domains, focusThemes, type CaseItem } from '@/lib/content'
import { casesHref } from '@/components/sections/related-cases'
import { OriginTag } from '@/components/sections/home-blocks'
import { PartyChain } from '@/components/sections/cases-explorer'
import { SubHeading, NoOrphan } from '@/components/site/ui-parts'

export function CaseDetail({ item }: { item: CaseItem }) {
  const steps = [
    { label: '背景・思い', body: item.background },
    { label: '共創のプロセス', body: item.approach },
    { label: '生まれた変化', body: item.outcome },
  ].filter((s) => s.body)

  return (
    <article className="flex flex-col gap-10">
      <img src={item.image || '/placeholder.svg'} alt="" className="aspect-[21/9] w-full object-cover" />

      <div className="grid gap-4 md:grid-cols-2">
        <section aria-labelledby="case-empathy" className="flex flex-col gap-3 bg-muted p-6">
          <h2 id="case-empathy" className="text-sm font-bold">
            生まれた共感・共創
          </h2>
          <PartyChain parties={item.empathy.parties} />
          <p className="prose-width leading-8"><NoOrphan>{item.empathy.body}</NoOrphan></p>
        </section>
        <section aria-labelledby="case-created" className="flex flex-col gap-3 border-2 border-primary p-6">
          <h2 id="case-created" className="text-sm font-bold text-primary">
            創出した事業・サービス
          </h2>
          <p className="text-lg leading-relaxed font-bold text-balance">{item.created}</p>
        </section>
      </div>

      <ol className="flex flex-col gap-10">
        {steps.map((s, i) => (
          <li key={s.label} className="flex flex-col gap-4">
            <SubHeading>{`${i + 1}. ${s.label}`}</SubHeading>
            <p className="prose-width leading-8"><NoOrphan>{s.body}</NoOrphan></p>
          </li>
        ))}
      </ol>

      {item.learning && (
        <div className="flex flex-col gap-2 border-l-4 border-primary bg-muted p-6">
          <h3 className="font-bold">学び</h3>
          <p className="prose-width text-sm leading-relaxed"><NoOrphan>{item.learning}</NoOrphan></p>
        </div>
      )}

      <a
        href={item.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full max-w-80 items-center justify-between gap-3 self-center bg-foreground px-6 py-4 text-sm font-bold text-background transition-opacity hover:opacity-80"
      >
        インタビュー記事の全文を読む
        <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
        <span className="sr-only">（NODE公式サイトを新しいタブで開く）</span>
      </a>

      <dl className="grid gap-x-8 gap-y-5 border-t pt-8 text-sm sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-bold text-muted-foreground">クライアント</dt>
          <dd>{item.client}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-bold text-muted-foreground">アプローチ</dt>
          <dd className="flex flex-wrap items-center gap-2">
            <OriginTag origin={item.origin} />
            {`${caseOrigins[item.origin].title}（${caseOrigins[item.origin].balance}）`}
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-bold text-muted-foreground">共感のテーマ</dt>
          <dd className="flex flex-wrap gap-x-3 gap-y-1">
            {item.themes.map((t) => (
              <Link key={t} href={casesHref({ theme: t })} className="hover:text-primary hover:underline">
                {focusThemes.find((f) => f.id === t)?.label}
              </Link>
            ))}
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-bold text-muted-foreground">価値の循環がもたらした成果</dt>
          <dd className="flex flex-col gap-1 leading-relaxed">
            <span>{`経済価値：${item.outcomes.economic}`}</span>
            <span>{`社会価値：${item.outcomes.social}`}</span>
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-bold text-muted-foreground">支えたアプローチ</dt>
          <dd className="flex flex-col gap-2">
            <span className="flex flex-wrap gap-x-3 gap-y-1 text-muted-foreground">
              {item.supports.map((s) => (
                <span key={s}>{`#${s}`}</span>
              ))}
            </span>
            <span className="flex flex-wrap gap-x-3 gap-y-1">
              {item.domains.map((id) => (
                <Link key={id} href={casesHref({ domain: id })} className="text-xs text-primary hover:underline">
                  {`${domains.find((d) => d.id === id)?.title}の事例`}
                </Link>
              ))}
            </span>
          </dd>
        </div>
      </dl>

      <div className="flex flex-col gap-4">
        <p className="text-sm font-bold">その他の事例</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {cases
            .filter((c) => c.id !== item.id)
            .slice(0, 4)
            .map((c) => (
              <li key={c.id}>
                <Link href={`/lab/cases/${c.id}`} className="flex flex-col gap-0.5 border px-4 py-3 hover:border-primary">
                  <span className="text-xs text-muted-foreground">{c.client}</span>
                  <span className="text-sm text-primary">{c.title}</span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </article>
  )
}
