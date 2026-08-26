import type { Metadata } from 'next'
import { Onest } from 'next/font/google'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { type FooterDoc, getGlobal, type HeaderDoc, type SiteSettingsDoc } from '@/lib/cms'
import { site } from '@/lib/site'

import '../globals.css'

// Onest adalah tipografi dari design system sumber; dipetakan ke --font-onest
// yang dipakai token --font-primary di globals.css.
const onest = Onest({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-onest',
})

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description:
    'Platform perbankan digital untuk individu dan bisnis: rekening multi-currency, kredit berbasis arus kas, investasi terkelola, dan API embedded finance.',
  metadataBase: new URL('https://reactbank.example'),
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: site.name,
  },
}

/**
 * Global diambil di SERVER, sekali per render, lalu diturunkan sebagai props.
 *
 * Header adalah komponen klien; kalau ia mengambil sendiri, navigasi baru muncul
 * setelah hidrasi dan alamat CMS ikut terekspos ke browser.
 *
 * Nilai kosong TIDAK diteruskan. Global yang belum pernah disimpan mengembalikan
 * objek tanpa isi, dan meneruskannya menimpa data cadangan komponen dengan
 * array kosong — situs kehilangan seluruh navigasinya justru pada kondisi yang
 * paling mungkin terjadi, yaitu saat global baru dibuat.
 */
const nonEmpty = <T,>(value: T[] | null | undefined): T[] | undefined =>
  value?.length ? value : undefined

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [header, footer, settings] = await Promise.all([
    getGlobal<HeaderDoc>('header'),
    getGlobal<FooterDoc>('footer'),
    getGlobal<SiteSettingsDoc>('site-settings'),
  ])

  return (
    <html lang="id" className={onest.variable}>
      <body>
        <Header
          action={header?.action?.label ? header.action : undefined}
          mainNav={nonEmpty(header?.mainNav) as never}
          megaMenu={nonEmpty(header?.megaMenu) as never}
        />
        <main id="main-content">{children}</main>
        <Footer
          columns={nonEmpty(footer?.columns)}
          email={settings?.contact?.email ?? undefined}
          siteName={settings?.name ?? undefined}
        />
      </body>
    </html>
  )
}
