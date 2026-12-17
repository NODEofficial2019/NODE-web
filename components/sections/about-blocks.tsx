import { ArrowUpRight } from 'lucide-react'
import { aboutProfile, ceoMessage, mvv } from '@/lib/content'
import { MoreButton, SectionHeading, NoOrphan } from '@/components/site/ui-parts'

export function AboutValues() {
  return (
    <section aria-labelledby="about-values" className="flex flex-col gap-10">
      <SectionHeading id="about-values" title="大切にしていること" />
      <ul className="flex flex-col border-t">
        {mvv.map((v) => (
          <li key={v.label} className="flex flex-col gap-3 border-b py-8 md:flex-row md:gap-12 md:py-10">
            <h3 className="shrink-0 text-sm font-bold tracking-widest text-primary md:w-40 md:pt-1">{v.label}</h3>
            <div className="flex flex-col gap-3">
              <p className="text-xl leading-snug font-bold text-balance md:text-2xl">{v.title}</p>
              <p className="prose-width leading-8 text-pretty"><NoOrphan>{v.body}</NoOrphan></p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function AboutMessage() {
  const c = ceoMessage
  return (
    <section aria-labelledby="about-message" className="flex flex-col gap-10">
      <SectionHeading id="about-message" title="事業にかける想い" />
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-12">
        <figure className="flex shrink-0 flex-col gap-4 md:w-72">
          <img src={c.photo || '/placeholder.svg'} alt={`${c.role} ${c.name}の写真`} className="aspect-[4/3] w-full object-cover" />
          <figcaption className="flex flex-col gap-2">
            <p className="text-sm">{c.role}</p>
            <p className="text-lg font-bold">
              {c.name}
              <span className="ml-2 text-sm font-normal text-muted-foreground">{`（${c.kana}）`}</span>
            </p>
            <p className="text-sm leading-7 text-foreground/85"><NoOrphan>{c.career}</NoOrphan></p>
          </figcaption>
          <ul className="flex flex-col gap-2 border-t pt-4">
            {c.links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-1 text-sm leading-6 font-bold text-primary hover:underline"
                >
                  {l.label}
                  <ArrowUpRight className="mt-1 size-4 shrink-0" aria-hidden="true" />
                  <span className="sr-only">（外部サイト・新しいタブで開きます）</span>
                </a>
              </li>
            ))}
          </ul>
        </figure>
        <div className="flex flex-col gap-10">
          {c.paragraphs.map((p) => (
            <div key={p.heading} className="flex flex-col gap-4">
              <h3 className="border-b border-primary pb-3 text-lg leading-snug font-bold text-balance md:text-xl">{p.heading}</h3>
              {p.body.map((t) => (
                <p key={t.slice(0, 16)} className="leading-8 text-pretty">
                  <NoOrphan>{t}</NoOrphan>
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function AboutMembers() {
  return (
    <section aria-labelledby="about-members" className="flex flex-col gap-8">
      <SectionHeading
        id="about-members"
        title="活躍するメンバー"
        lead="NODEの社員を中心に、経営者・実務家、パートナー企業、社会起業家、次の世代を担う学生まで、立場や組織を越えた仲間が集まっています。"
      />
      <MoreButton href="/community#management">メンバーを見る</MoreButton>
    </section>
  )
}

export function AboutProfile() {
  return (
    <section aria-labelledby="about-profile" className="flex flex-col gap-10">
      <SectionHeading id="about-profile" title="会社概要" />
      <dl className="flex flex-col border-t">
        {aboutProfile.map((row) => (
          <div key={row.term} className="flex flex-col gap-2 border-b py-5 md:flex-row md:gap-8">
            <dt className="shrink-0 text-sm leading-7 font-bold md:w-48">{row.term}</dt>
            <dd className="flex flex-col gap-2 text-sm leading-7">
              {row.desc.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
