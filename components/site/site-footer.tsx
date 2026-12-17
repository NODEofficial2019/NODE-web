'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { childHref, getTrail, sectionLanding, sections } from '@/lib/sitemap'

function CtaBand() {
  return (
    <section aria-label="お問い合わせ" className="mx-auto w-full max-w-5xl px-5 pb-16">
      <div className="flex flex-col items-center gap-5 bg-cta px-5 py-8 text-center text-cta-foreground">
        <p className="leading-relaxed font-bold text-pretty md:text-lg">
          わが未知をゆく人と、ともにゆく。
          <br />
          経営・事業の変革について、まずは壁打ちからご相談ください。
        </p>
        <Link
          href="/contact"
          className="relative flex w-full max-w-xs items-center justify-center bg-background px-8 py-2.5 font-bold text-cta transition-opacity hover:opacity-90"
        >
          お問い合わせ
          <ChevronRight className="absolute right-3 size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

export function SiteFooter() {
  const pathname = usePathname()
  const trail = getTrail(pathname)

  return (
    <>
      {pathname !== '/contact' && pathname !== '/recruit' && <CtaBand />}
      <footer>
        <nav aria-label="パンくずリスト" className="bg-muted">
          <ol className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-5 py-4 text-xs">
            {trail.map((t, i) => (
              <li key={`${t.href}-${t.label}`} className="flex items-center gap-2">
                {i > 0 && <ChevronRight className="size-3 text-muted-foreground" aria-hidden="true" />}
                {i === trail.length - 1 ? (
                  <span aria-current="page">{t.label}</span>
                ) : (
                  <Link href={t.href} className="hover:text-primary">
                    {t.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mx-auto flex max-w-5xl flex-col items-center gap-14 px-5 py-12">
          <nav aria-label="サイトマップ" className="grid w-full grid-cols-2 gap-8 md:grid-cols-5">
            {sections.map((s) => (
              <div key={s.href} className="flex flex-col gap-3">
                <Link href={sectionLanding(s)} className="text-xs font-bold hover:text-primary">
                  {s.label}
                </Link>
                <ul className="flex flex-col gap-2">
                  {s.children.map((c) => (
                    <li key={c.slug}>
                      <Link href={childHref(s, c)} className="text-xs text-muted-foreground hover:text-primary">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <ul className="flex flex-col gap-3 text-xs font-bold">
              <li>
                <Link href="/" className="hover:text-primary">
                  HOME
                </Link>
              </li>
              <li>
                <Link href="/recruit" className="hover:text-primary">
                  Recruit
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <img src="/images/logo.svg" alt="NODE" className="h-6 w-auto" />

          <div className="flex flex-col items-center gap-2 text-xs">
            <ul className="flex flex-wrap justify-center text-link">
              {['SITEMAP', 'PRIVACY POLICY', '情報セキュリティ基本方針'].map((label, i) => (
                <li key={label} className="flex">
                  {i > 0 && (
                    <span className="px-1 text-foreground" aria-hidden="true">
                      |
                    </span>
                  )}
                  <Link href="#" className="hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <small className="text-xs">COPYRIGHT 2026 NODE CO., LTD.</small>
          </div>
        </div>
      </footer>
    </>
  )
}
