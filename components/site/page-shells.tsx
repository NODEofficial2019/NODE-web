import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { childHref, type SiteSection, type SubPage } from '@/lib/sitemap'
import { cn } from '@/lib/utils'
import {
  Container,
  FoundationStrip,
  MoreButton,
  NoOrphan,
  PageBanner,
  PageTitle,
  SectionHeading,
} from './ui-parts'

export function ChildCards({ section, items }: { section: SiteSection; items?: SubPage[] }) {
  const list = items ?? section.children
  return (
    <ul className={cn('grid gap-5 md:grid-cols-2 md:gap-6', list.length % 3 === 0 && 'lg:grid-cols-3')}>
      {list.map((c) => (
        <li key={c.slug} className="flex">
          <Link
            href={childHref(section, c)}
            className="group card-interactive flex w-full flex-col gap-4 border bg-background p-6 md:p-8"
          >
            <h3 className="border-b border-primary pb-3 text-lg leading-snug font-bold text-balance group-hover:text-primary md:text-xl">
              {c.label}
            </h3>
            <p className="line-clamp-4 text-sm leading-7 text-foreground/85"><NoOrphan>{c.summary}</NoOrphan></p>
            <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-bold text-primary">
              詳しく見る
              <ChevronRight
                className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden="true"
              />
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
    ...(section.landing ? [] : [{ key: '__index', label: `${section.label} トップ`, href: section.href }]),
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
  foundationLast = false,
  children,
}: {
  section: SiteSection
  hideCards?: boolean
  foundationLast?: boolean
  children?: React.ReactNode
}) {
  const groups = Array.from(new Set(section.children.map((c) => c.group).filter(Boolean))) as string[]

  return (
    <>
      <PageBanner en={section.label} sub={section.ja} image={section.banner} visual={section.visual} />
      <SectionTabs section={section} />
      <Container className="flex flex-col gap-20 py-16 md:gap-28 md:py-24">
        <PageTitle
          eyebrow={section.eyebrow}
          title={section.title}
          lead={section.lead}
          foundation={foundationLast ? undefined : section.foundation}
        />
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
        {foundationLast && section.foundation && section.foundation.length > 0 && (
          <FoundationStrip items={section.foundation} className="self-center" />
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
  hideEyebrow = false,
  hideTitle = false,
  hideLead = false,
  children,
}: {
  section: SiteSection
  current: SubPage
  title?: string
  lead?: string
  banner?: string
  hideEyebrow?: boolean
  hideTitle?: boolean
  hideLead?: boolean
  children: React.ReactNode
}) {
  const foundation = title ? undefined : current.foundation
  const showHeader = !(hideEyebrow && hideTitle && hideLead && !foundation?.length)

  return (
    <>
      <PageBanner
        en={section.label}
        sub={section.ja}
        image={banner ?? current.banner ?? section.banner}
        visual={current.visual ?? section.visual}
      />
      <SectionTabs section={section} currentSlug={current.slug} />
      <Container
        className={cn('flex flex-col gap-16 pb-16 md:gap-24 md:pb-24', showHeader ? 'pt-16 md:pt-24' : 'pt-12 md:pt-16')}
      >
        {showHeader && (
          <PageTitle
            eyebrow={title || current.catch ? current.label : (current.group ?? section.ja)}
            title={title ?? current.catch ?? current.label}
            lead={lead ?? current.summary}
            foundation={foundation}
            hideEyebrow={hideEyebrow}
            hideTitle={hideTitle}
            hideLead={hideLead}
          />
        )}
        <div className="flex flex-col gap-16 md:gap-20">{children}</div>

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
          {!section.landing && <MoreButton href={section.href}>{`${section.label} - ${section.ja}`}</MoreButton>}
        </nav>
      </Container>
    </>
  )
}
