import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { childHref, type SiteSection, type SubPage } from '@/lib/sitemap'
import { cn } from '@/lib/utils'
import {
  Container,
  MoreButton,
  PageBanner,
  PageTitle,
  SectionHeading,
} from './ui-parts'

export function ChildCards({ section, items }: { section: SiteSection; items?: SubPage[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {(items ?? section.children).map((c) => (
        <li key={c.slug}>
          <Link
            href={childHref(section, c)}
            className="group flex h-full flex-col gap-4 border p-6 transition-colors hover:border-primary"
          >
            <h3 className="border-b-2 border-primary pb-2 text-lg font-bold group-hover:text-primary">
              {c.label}
            </h3>
            <p className="text-sm leading-relaxed">{c.summary}</p>
            <span className="mt-auto flex items-center gap-1 text-sm text-primary">
              詳しく見る
              <ChevronRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function SectionTabs({ section, currentSlug }: { section: SiteSection; currentSlug?: string }) {
  if (section.children.length === 0) return null
  const tabs = [
    { key: '__index', label: `${section.label} トップ`, href: section.href },
    ...section.children.map((c) => ({ key: c.slug, label: c.label, href: childHref(section, c) })),
  ]
  return (
    <nav aria-label={`${section.label} メニュー`} className="border-b bg-background">
      <ul className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-5">
        {tabs.map((t) => {
          const isCurrent = (currentSlug ?? '__index') === t.key
          return (
            <li key={t.key} className="shrink-0">
              <Link
                href={t.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={cn(
                  '-mb-px flex border-b-4 px-4 py-4 text-sm whitespace-nowrap transition-colors',
                  isCurrent
                    ? 'border-primary font-bold text-primary'
                    : 'border-transparent hover:border-muted-foreground/40 hover:text-primary',
                )}
              >
                {t.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function SectionIndex({
  section,
  hideCards = false,
  children,
}: {
  section: SiteSection
  hideCards?: boolean
  children?: React.ReactNode
}) {
  const groups = Array.from(new Set(section.children.map((c) => c.group).filter(Boolean))) as string[]

  return (
    <>
      <PageBanner en={section.label} sub={section.ja} image={section.banner} visual={section.visual} />
      <SectionTabs section={section} />
      <Container className="flex flex-col gap-16 py-14">
        <PageTitle eyebrow={section.eyebrow} title={section.title} lead={section.lead} foundation={section.foundation} />
        {children}
        {hideCards ? null : groups.length > 0 ? (
          groups.map((g) => (
            <section key={g} className="flex flex-col gap-8">
              <SectionHeading title={g} />
              <ChildCards section={section} items={section.children.filter((c) => c.group === g)} />
            </section>
          ))
        ) : (
          <ChildCards section={section} />
        )}
      </Container>
    </>
  )
}

export function SubpageShell({
  section,
  current,
  title,
  lead,
  banner,
  hideTitle = false,
  hideLead = false,
  children,
}: {
  section: SiteSection
  current: SubPage
  title?: string
  lead?: string
  banner?: string
  hideTitle?: boolean
  hideLead?: boolean
  children: React.ReactNode
}) {
  return (
    <>
      <PageBanner
        en={section.label}
        sub={section.ja}
        image={banner ?? current.banner ?? section.banner}
        visual={current.visual ?? section.visual}
      />
      <SectionTabs section={section} currentSlug={current.slug} />
      <Container className="flex flex-col gap-14 py-14">
        <PageTitle
          eyebrow={title || current.catch ? current.label : (current.group ?? section.ja)}
          title={title ?? current.catch ?? current.label}
          lead={lead ?? current.summary}
          foundation={title ? undefined : current.foundation}
          hideTitle={hideTitle}
          hideLead={hideLead}
        />
        <div className="flex flex-col gap-10">{children}</div>

        <nav aria-labelledby="sibling-nav" className="flex flex-col gap-6 border-t pt-12">
          <SectionHeading id="sibling-nav" title={section.label} sub={section.ja} />
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {section.children.map((c) => {
              const isCurrent = c.slug === current.slug
              return (
                <li key={c.slug}>
                  <Link
                    href={childHref(section, c)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between gap-3 border px-4 py-3 text-sm transition-colors',
                      isCurrent ? 'border-primary bg-primary text-primary-foreground' : 'hover:border-primary hover:text-primary',
                    )}
                  >
                    {c.label}
                    <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              )
            })}
          </ul>
          <MoreButton href={section.href}>{`${section.label} - ${section.ja}`}</MoreButton>
        </nav>
      </Container>
    </>
  )
}
