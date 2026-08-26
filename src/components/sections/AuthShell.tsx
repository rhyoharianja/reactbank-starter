import Link from 'next/link'
import type { ReactNode } from 'react'

import { Stat } from '../../components/ui/Card'
import { trustIndicators } from '../../lib/site'

/**
 * Layout dua kolom untuk halaman autentikasi: form di kiri, panel gelap di kanan.
 *
 * Ini pembungkus halaman, bukan section yang bisa disusun editor — form-nya
 * datang dari `children`. Panel kanannya tetap dibuat berbasis props supaya
 * teks promosinya tidak terkunci di dalam komponen.
 */

export type AuthShellHighlight = {
  label?: string
  value?: string
}

export type AuthShellProps = {
  children: ReactNode
  description?: string
  footer?: ReactNode
  highlights?: AuthShellHighlight[]
  panelDescription?: string
  panelLinkHref?: string
  panelLinkLabel?: string
  panelTitle?: string
  title?: string
}

export function AuthShell({
  children,
  description = '',
  footer,
  highlights = trustIndicators.slice(0, 4),
  panelDescription = 'Setiap mutasi punya jejak yang bisa dilacak, setiap biaya tampil sebelum konfirmasi.',
  panelLinkHref = '/security',
  panelLinkLabel = 'Baca standar keamanan kami',
  panelTitle = 'Perbankan yang bisa Anda audit sendiri',
  title = '',
}: AuthShellProps) {
  return (
    <section className="grid lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-2">
      <div className="flex items-center justify-center px-4 py-14 sm:px-8 lg:py-20">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
          <p className="text-paragraph_black mt-3 text-base">{description}</p>
          <div className="mt-8">{children}</div>
          {footer ? <div className="text-paragraph_black mt-8 text-base">{footer}</div> : null}
        </div>
      </div>

      <div className="bg-secondary relative hidden overflow-hidden px-12 py-20 lg:flex lg:flex-col lg:justify-center">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 60% at 70% 20%, rgba(209,222,111,0.2) 0%, transparent 70%)',
          }}
          aria-hidden
        />
        <div className="relative max-w-md">
          <h2 className="text-3xl font-bold text-white xl:text-4xl">{panelTitle}</h2>
          <p className="text-paragraph_white mt-4 text-lg">{panelDescription}</p>

          {highlights?.length ? (
            <dl className="mt-12 grid grid-cols-2 gap-8">
              {highlights.map((item, i) => (
                <div key={item.label ?? i}>
                  <Stat value={item.value ?? ''} label={item.label ?? ''} />
                </div>
              ))}
            </dl>
          ) : null}

          {panelLinkLabel ? (
            <Link
              href={panelLinkHref}
              className="text-primary mt-12 inline-flex items-center gap-2 text-base font-semibold hover:underline"
            >
              {panelLinkLabel}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  )
}
