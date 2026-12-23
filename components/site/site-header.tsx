'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Menu, X } from 'lucide-react'
import { childHref, sectionLanding, sections } from '@/lib/sitemap'
import { cn } from '@/lib/utils'

const navItemClass = cn(
  'relative py-2 text-sm transition-colors lg:text-base hover:text-primary',
  'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-1 after:bg-muted-foreground/40 after:opacity-0 after:transition-opacity hover:after:opacity-100',
)

const utilityLinks = [
  { label: 'Company', ja: 'NODEについて', href: '/about' },
  { label: 'Contact', ja: 'お問い合わせ', href: '/contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
    setOpenMenu(null)
  }, [pathname])

  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-5 md:h-24">
        <Link href="/" aria-label="株式会社NODE トップ" className="shrink-0">
          <img src="/images/logo.svg" alt="NODE" className="h-4 w-auto md:h-5" />
        </Link>

        <nav aria-label="グローバルナビゲーション" className="ml-auto hidden h-full md:block">
          <ul className="flex h-full items-center gap-6 lg:gap-10 xl:gap-12">
            {sections.map((s) => {
              const active = pathname.startsWith(s.href)
              const expanded = openMenu === s.key
              const groups = Array.from(new Set(s.children.map((c) => c.group ?? '')))
              return (
                <li
                  key={s.href}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => setOpenMenu(s.key)}
                  onMouseLeave={() => setOpenMenu(null)}
                  onFocus={() => setOpenMenu(s.key)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenMenu(null)
                  }}
                  onKeyDown={(e) => e.key === 'Escape' && setOpenMenu(null)}
                >
                  <Link
                    href={sectionLanding(s)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(navItemClass, active && 'after:opacity-100')}
                  >
                    {s.label}
                  </Link>

                  <div
                    id={`menu-${s.key}`}
                    className={cn(
                      'absolute top-full left-1/2 w-72 -translate-x-1/2 border-t-4 border-primary bg-background shadow-lg',
                      expanded ? 'block' : 'hidden',
                    )}
                  >
                    {!s.landing && (
                      <Link
                        href={s.href}
                        className="flex items-center justify-between gap-3 bg-muted px-5 py-3 text-sm font-bold hover:text-primary"
                      >
                        <span className="flex flex-col">
                          {`${s.label} トップ`}
                          <span className="text-xs font-normal text-muted-foreground">{s.ja}</span>
                        </span>
                        <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
                      </Link>
                    )}
                    {groups.map((g) => (
                      <div key={g || 'default'}>
                        {g && <p className="px-5 pt-3 text-xs font-bold text-primary">{g}</p>}
                        <ul className="flex flex-col py-1">
                          {s.children
                            .filter((c) => (c.group ?? '') === g)
                            .map((c) => {
                              const href = childHref(s, c)
                              const current = pathname === href || pathname.startsWith(`${href}/`)
                              return (
                                <li key={c.slug}>
                                  <Link
                                    href={href}
                                    aria-current={current ? 'page' : undefined}
                                    className={cn(
                                      'flex items-center justify-between gap-3 px-5 py-2.5 text-sm hover:bg-muted hover:text-primary',
                                      current && 'text-primary',
                                    )}
                                  >
                                    {c.label}
                                    <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
                                  </Link>
                                </li>
                              )
                            })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </li>
              )
            })}
            <li className="flex h-full items-center">
              <Link
                href="/recruit"
                aria-current={pathname === '/recruit' ? 'page' : undefined}
                className={cn(navItemClass, pathname === '/recruit' && 'after:opacity-100')}
              >
                Recruit
              </Link>
            </li>
          </ul>
        </nav>

        <ul className="hidden flex-col items-start gap-1.5 border-l pl-4 text-xs text-muted-foreground md:flex lg:pl-6">
          {utilityLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={cn('hover:text-primary', pathname === l.href && 'text-primary')}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex size-10 items-center justify-center md:hidden"
          aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="モバイルナビゲーション"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t bg-background md:hidden"
        >
          <ul className="flex flex-col">
            <li className="border-b">
              <Link href="/" className="block px-5 py-4 text-sm font-bold transition-colors hover:bg-muted hover:text-primary">
                HOME
              </Link>
            </li>
            {sections.map((s) => (
              <li key={s.href} className="flex flex-col border-b py-2">
                <Link href={sectionLanding(s)} className="flex items-baseline gap-3 px-5 py-2.5 transition-colors hover:text-primary">
                  <span className="text-sm font-bold">{s.label}</span>
                  <span className="text-xs text-muted-foreground">{s.ja}</span>
                </Link>
                {s.children.map((c) => (
                  <Link key={c.slug} href={childHref(s, c)} className="px-8 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary">
                    {`― ${c.label}`}
                  </Link>
                ))}
              </li>
            ))}
            <li className="border-b">
              <Link href="/recruit" className="flex items-baseline gap-3 px-5 py-4 transition-colors hover:bg-muted hover:text-primary">
                <span className="text-sm font-bold">Recruit</span>
                <span className="text-xs text-muted-foreground">採用情報</span>
              </Link>
            </li>
            {utilityLinks.map((l) => (
              <li key={l.href} className="border-b">
                <Link href={l.href} className="flex items-baseline gap-3 px-5 py-4 transition-colors hover:bg-muted hover:text-primary">
                  <span className="text-sm font-bold">{l.label}</span>
                  <span className="text-xs text-muted-foreground">{l.ja}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
