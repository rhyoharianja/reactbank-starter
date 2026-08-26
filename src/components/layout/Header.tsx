'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import {
  mainNav as defaultMainNav,
  megaMenu as defaultMegaMenu,
  type NavChild,
  type NavItem,
} from '@/lib/site'
import { cn } from '@/lib/utils'

/**
 * Navigasi datang sebagai props dari global Payload, dengan data statis sebagai
 * cadangan.
 *
 * Cadangannya BUKAN kemewahan: global yang belum pernah disimpan mengembalikan
 * array kosong, dan header tanpa navigasi bukan halaman yang "kurang sedikit" —
 * ia halaman yang tidak bisa dipakai. Kondisi itu pasti terjadi sekali, tepat
 * saat global-nya baru dibuat.
 */

export type HeaderAction = {
  href?: null | string
  label?: null | string
}

export type HeaderProps = {
  action?: HeaderAction
  mainNav?: NavItem[]
  megaMenu?: { items?: NavChild[]; label?: string }[]
}

const DEFAULT_ACTION: HeaderAction = { href: '/apply-loan', label: 'Buka Rekening' }

export function Header({
  action = DEFAULT_ACTION,
  mainNav = defaultMainNav,
  megaMenu = defaultMegaMenu,
}: HeaderProps = {}) {
  /*
   * Di mobile mega menu dipipihkan: tiap tab jadi satu grup accordion biasa.
   * Label bisa sama antara `mainNav` dan `megaMenu` (mis. "Perusahaan"), jadi
   * setiap entri diberi `id` berprefiks sumbernya untuk dipakai sebagai key
   * React sekaligus penanda grup yang sedang terbuka.
   */
  const mobileNav: (NavItem & { id: string })[] = [
    ...mainNav.map((item) => ({ ...item, id: `nav-${item.label}` })),
    ...megaMenu.map((group) => ({
      children: group.items ?? [],
      id: `mega-${group.label}`,
      label: group.label ?? '',
    })),
  ]

  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [megaTab, setMegaTab] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  // Tutup menu tiap kali rute berubah supaya tidak menempel di halaman baru.
  useEffect(() => {
    setMobileOpen(false)
    setOpenGroup(null)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const isActive = (href?: string) =>
    href ? (href === '/' ? pathname === '/' : pathname.startsWith(href)) : false

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-colors duration-300',
        scrolled ? 'bg-secondary/95 backdrop-blur-lg' : 'bg-secondary',
      )}
    >
      <a
        href="#main-content"
        className="focus:bg-primary focus:text-title_black sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:px-4 focus:py-2"
      >
        Lompat ke konten
      </a>

      <div className="container flex h-18 items-center justify-between gap-6 lg:h-20">
        <Logo />

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {mainNav.map((item) => (
              <li key={item.label} className="group relative">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="nav-link text-paragraph_white hover:text-white"
                      aria-haspopup="true"
                    >
                      {item.label}
                      <ChevronDown />
                    </button>
                    <div className="invisible absolute top-full left-0 z-10 w-80 translate-y-2 pt-4 opacity-0 transition duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <ul className="border-border flex flex-col gap-1 rounded-2xl border bg-white p-3 shadow-[0_24px_60px_-24px_rgba(13,13,13,0.25)]">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className={cn(
                                'hover:bg-background block rounded-xl px-4 py-3 transition-colors',
                                isActive(child.href) && 'bg-background',
                              )}
                            >
                              <span className="text-title_black block text-base font-semibold">
                                {child.label}
                              </span>
                              {child.description ? (
                                <span className="text-paragraph_black mt-0.5 block text-sm">
                                  {child.description}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href ?? '/'}
                    data-active={isActive(item.href)}
                    className={cn(
                      'nav-link hover:text-white',
                      isActive(item.href) ? 'text-white' : 'text-paragraph_white',
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}

            {/* Mega menu bertab: satu panel lebar berisi seluruh halaman. */}
            <li className="group static">
              <button
                type="button"
                className="nav-link text-paragraph_white hover:text-white"
                aria-haspopup="true"
              >
                Semua Halaman
                <ChevronDown />
              </button>

              <div className="invisible absolute top-full left-0 z-10 w-full translate-y-2 pt-4 opacity-0 transition duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="container">
                  <div className="border-border grid gap-6 rounded-2xl border bg-white p-4 shadow-[0_24px_60px_-24px_rgba(13,13,13,0.25)] lg:grid-cols-[16rem_1fr]">
                    <div
                      role="tablist"
                      aria-label="Kelompok halaman"
                      className="bg-background flex flex-col gap-1 rounded-xl p-2"
                    >
                      {megaMenu.map((group, index) => (
                        <button
                          key={group.label}
                          type="button"
                          role="tab"
                          aria-selected={megaTab === index}
                          onMouseEnter={() => setMegaTab(index)}
                          onFocus={() => setMegaTab(index)}
                          onClick={() => setMegaTab(index)}
                          className={cn(
                            'flex items-center justify-between gap-2 rounded-lg px-4 py-3 text-left text-base font-semibold transition-colors duration-300',
                            megaTab === index
                              ? 'bg-secondary text-white'
                              : 'text-title_black hover:bg-white',
                          )}
                        >
                          {group.label}
                          <ArrowRight />
                        </button>
                      ))}
                    </div>

                    <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                      {(megaMenu[megaTab]?.items ?? []).map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="hover:border-primary border-border group/item flex h-full gap-3 rounded-xl border bg-white p-4 transition-colors"
                          >
                            <span
                              className="bg-primary text-title_black inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
                              aria-hidden
                            >
                              {child.label.charAt(0)}
                            </span>
                            <span>
                              <span className="text-title_black block text-base font-semibold">
                                {child.label}
                              </span>
                              {child.description ? (
                                <span className="text-paragraph_black mt-0.5 block text-sm">
                                  {child.description}
                                </span>
                              ) : null}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/sign-in"
            className="text-paragraph_white hover:text-primary text-base font-medium transition-colors"
          >
            Masuk
          </Link>
          <Button href={action?.href ?? '/apply-loan'} variant="primary">
            {action?.label ?? DEFAULT_ACTION.label}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          className="border-primary/40 text-primary inline-flex size-11 items-center justify-center rounded-full border lg:hidden"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Panel mobile */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="bg-secondary max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 lg:hidden"
      >
        <nav aria-label="Navigasi mobile" className="container py-6">
          <ul className="flex flex-col divide-y divide-white/10">
            {mobileNav.map((item) => (
              <li key={item.id} className="py-1">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenGroup((current) => (current === item.id ? null : item.id))
                      }
                      aria-expanded={openGroup === item.id}
                      className="text-paragraph_white flex w-full items-center justify-between py-3 text-base font-medium"
                    >
                      {item.label}
                      <span
                        className={cn(
                          'transition-transform duration-300',
                          openGroup === item.id && 'rotate-180',
                        )}
                      >
                        <ChevronDown />
                      </span>
                    </button>
                    {openGroup === item.id ? (
                      <ul className="border-primary/40 mb-3 ml-1 flex flex-col gap-1 border-l pl-4">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="hover:text-primary block py-2 text-base text-white"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </>
                ) : (
                  <Link
                    href={item.href ?? '/'}
                    className="text-paragraph_white hover:text-primary block py-3 text-base font-medium"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-3">
            <Button href={action?.href ?? '/apply-loan'} variant="primary">
              {action?.label ?? DEFAULT_ACTION.label}
            </Button>
            <Button href="/sign-in" variant="outline-white">
              Masuk
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}

function ChevronDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
