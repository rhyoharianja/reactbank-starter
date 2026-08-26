import { BlockRenderer, type BlockRow } from '@/blocks/registry'
import { getPage } from '@/lib/cms'

/**
 * Route preview untuk Live Preview milik Payload.
 *
 * CMS membuka URL ini di dalam iframe. Karena origin-nya berbeda, cookie sesi
 * Payload TIDAK ikut terkirim ke sini — jadi draft diambil memakai token yang
 * dioper lewat query, bukan mengandalkan cookie.
 *
 * `dynamic = 'force-dynamic'`: preview harus selalu memperlihatkan simpanan
 * terakhir. Versi ter-cache pada halaman preview justru menyembunyikan
 * perubahan yang baru saja disimpan editor, dan itu terbaca sebagai bug.
 */
export const dynamic = 'force-dynamic'

export default async function PreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string; token?: string }>
}) {
  const { slug = 'home', token } = await searchParams
  const page = await getPage(slug, { draft: true, token })

  if (!page) {
    return (
      <div className="container section-spacing-md">
        <p className="text-paragraph_black">
          Halaman <code>{slug}</code> belum ada, atau draftnya butuh sesi yang sah.
        </p>
      </div>
    )
  }

  return <BlockRenderer blocks={page.layout as BlockRow[]} />
}
