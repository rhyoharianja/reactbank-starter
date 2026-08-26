import { notFound } from 'next/navigation'

import { BlockRenderer, type BlockRow } from '@/blocks/registry'
import { getPage } from '@/lib/cms'

/**
 * Beranda, disusun dari CMS.
 *
 * Slug-nya `beranda-utama`, bukan `home`: `home` sudah dipakai halaman uji milik
 * boilerplate CMS dan isinya ditulis ulang oleh suite e2e setiap kali berjalan.
 * Memakai slug yang sama berarti beranda situs menampilkan konten uji.
 *
 * Berkas ini terpisah dari `[slug]/page.tsx` karena Next tidak mengizinkan
 * `page.tsx` dan route dinamis hidup bersama di level yang sama.
 */

export const revalidate = 60

export default async function HomePage() {
  const page = await getPage('beranda-utama')

  if (!page) {
    notFound()
  }

  return <BlockRenderer blocks={page.layout as BlockRow[]} />
}
