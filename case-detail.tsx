import Link from 'next/link'
import { cases } from '@/lib/content'
import { SubHeading } from '@/components/site/ui-parts'

type Case = (typeof cases)[number]

export function CaseDetail({ item }: { item: Case }) {
  const steps = [
    { label: '背景・課題', body: item.background },
    { label: 'アプローチ・共創のプロセス', body: item.approach },
    { label: '変化・成果', body: item.outcome },
  ].filter((s) => s.body)

  return (
    <article className="flex flex-col gap-10">
      <img src={item.image || '/placeholder.svg'} alt="" className="aspect-[21/9] w-full object-cover" />

      <dl className="grid gap-4 bg-muted p-6 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-bold text-primary">クライアント</dt>
          <dd className="text-sm">{item.client}</dd>
        </div>
        {item.result && (
          <div className="flex flex-col gap-1">
            <dt className="text-xs font-bold text-primary">主な成果</dt>
            <dd className="text-sm font-bold">{item.result}</dd>
          </div>
        )}
        <div className="flex flex-col gap-1 sm:col-span-2">
          <dt className="text-xs font-bold text-primary">領域タグ</dt>
          <dd className="flex flex-wrap gap-2 text-sm">
            {item.tags.map((t) => (
              <span key={t}>{`#${t}`}</span>
            ))}
          </dd>
        </div>
      </dl>

      <ol className="flex flex-col gap-10">
        {steps.map((s, i) => (
          <li key={s.label} className="flex flex-col gap-4">
            <SubHeading>{`${i + 1}. ${s.label}`}</SubHeading>
            <p className="leading-relaxed">{s.body}</p>
          </li>
        ))}
      </ol>

      {item.learning && (
        <div className="flex flex-col gap-2 border-l-4 border-primary bg-muted p-6">
          <h3 className="font-bold">学び</h3>
          <p className="text-sm leading-relaxed">{item.learning}</p>
        </div>
      )}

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
