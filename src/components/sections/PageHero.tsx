import Link from 'next/link'
import type { ReactNode } from 'react'

import { SectionLabel } from '../../components/ui/Section'

/** Banner standar untuk halaman dalam — konsisten di semua inner page. */

export type PageHeroCrumb = {
  href?: string
  label?: string
}

export type PageHeroProps = {
  breadcrumbs?: PageHeroCrumb[]
  children?: ReactNode
  description?: string
  /** Label tautan paling kiri di breadcrumb. */
  homeLabel?: string
  label?: string
  title?: string
}

export function PageHero({
  breadcrumbs = [],
  children,
  description,
  homeLabel = 'Beranda',
  label,
  title = '',
}: PageHeroProps = {}) {
  return (
    <section className="bg-secondary relative z-1 overflow-hidden py-14 md:py-18 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 -z-1"
        style={{
          background:
            'radial-gradient(55% 55% at 80% 20%, rgba(209,222,111,0.16) 0%, transparent 70%)',
        }}
        aria-hidden
      />
      <div className="container">
        <div className="flex max-w-3xl flex-col gap-4">
          {label ? <SectionLabel tone="dark">{label}</SectionLabel> : null}
          <h1 className="text-4xl leading-tight font-bold text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description ? (
            <p className="text-paragraph_white text-base sm:text-lg">{description}</p>
          ) : null}

          {breadcrumbs?.length ? (
            <nav aria-label="Breadcrumb" className="mt-2">
              <ol className="text-paragraph_white flex flex-wrap items-center gap-2 text-sm">
                <li>
                  <Link href="/" className="hover:text-primary transition-colors">
                    {homeLabel}
                  </Link>
                </li>
                {breadcrumbs.map((crumb, i) => (
                  <li key={crumb.label ?? i} className="flex items-center gap-2">
                    <span aria-hidden>/</span>
                    {crumb.href ? (
                      <Link href={crumb.href} className="hover:text-primary transition-colors">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-white">{crumb.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          {children}
        </div>
      </div>
    </section>
  )
}
