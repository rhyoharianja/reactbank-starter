import Link from 'next/link'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Form'
import { Logo } from '@/components/ui/Logo'
import { footerNav as defaultColumns, site } from '@/lib/site'

/**
 * Kolom tautan dan identitas datang dari global Payload, dengan data statis
 * sebagai cadangan — alasannya sama dengan di Header: global yang belum pernah
 * disimpan mengembalikan array kosong, dan footer tanpa tautan bukan footer.
 */

export type FooterColumn = {
  links?: { href?: null | string; label?: null | string }[]
  title?: null | string
}

export type FooterProps = {
  columns?: FooterColumn[]
  email?: null | string
  siteName?: null | string
}

export function Footer({
  columns = defaultColumns,
  email = site.email,
  siteName = site.name,
}: FooterProps = {}) {
  // Tahun dipatok, bukan `new Date()`: nilainya berbeda antara render server dan
  // browser di sekitar pergantian tahun, dan React melaporkannya sebagai
  // ketidakcocokan hidrasi.
  const year = 2026

  return (
    <footer className="bg-secondary text-paragraph_white">
      {/* Blok CTA yang menempel di atas footer */}
      <div className="container">
        <div className="border-b border-white/10 py-14 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <h2 className="max-w-xl text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-5xl">
              Siap memindahkan keuangan Anda ke ReactBank?
            </h2>
            <div className="flex flex-wrap gap-3">
              <Button href="/apply-loan" variant="primary">
                Buka Rekening
              </Button>
              <Button href="/contact" variant="outline-white">
                Bicara dengan Tim
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container grid gap-12 py-14 lg:grid-cols-[1.2fr_2fr] lg:py-20">
        <div className="flex flex-col gap-6">
          <Logo />
          <p className="max-w-sm text-base">
            {siteName} adalah platform perbankan digital untuk individu dan bisnis yang tumbuh
            cepat. Terdaftar dan diawasi OJK.
          </p>
          <form className="relative w-full max-w-92.5" aria-label="Langganan newsletter">
            <label htmlFor="footer-email" className="sr-only">
              Alamat email
            </label>
            <Input
              id="footer-email"
              name="email"
              type="email"
              tone="dark"
              autoComplete="email"
              placeholder="Masukkan email Anda"
              className="pr-36"
            />
            <button
              type="submit"
              className="button-base button-primary absolute! top-1.25 right-1.25 h-10 md:h-12"
            >
              Berlangganan
            </button>
          </form>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {columns?.map((group, i) => (
            <nav
              key={group.title ?? i}
              aria-label={group.title ?? undefined}
              className="flex flex-col gap-4"
            >
              <h3 className="text-base font-semibold text-white">{group.title}</h3>
              <ul className="flex flex-col gap-3">
                {group.links?.map((link, j) => (
                  <li key={link.href ?? j}>
                    <Link
                      href={link.href ?? '#'}
                      className="hover:text-primary text-base transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteName}. Seluruh hak cipta dilindungi.
          </p>
          <ul className="flex flex-wrap gap-6">
            <li>
              <Link href="/disclaimer" className="hover:text-primary transition-colors">
                Disclaimer
              </Link>
            </li>
            <li>
              <Link href="/security" className="hover:text-primary transition-colors">
                Keamanan
              </Link>
            </li>
            <li>
              <a href={`mailto:${email}`} className="hover:text-primary transition-colors">
                {email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
