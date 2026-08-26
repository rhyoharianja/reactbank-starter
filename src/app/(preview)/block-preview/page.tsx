import { BlockRenderer, type BlockRow } from '@/blocks/registry'
import { decodeBlockRow } from '@/lib/blockPreview'

/**
 * Merender SATU baris block, untuk canvas penyunting di CMS.
 *
 * CMS tidak lagi meng-import komponen section lewat berkas; ia memuat URL ini
 * dan menyuntikkan markup yang kembali. Dengan begitu komponen hanya hidup di
 * satu tempat, dan CMS bisa berdiri sebagai repositori sendiri.
 *
 * Ini HALAMAN, bukan route handler, dan itu bukan pilihan gaya: merender
 * komponen klien seperti `next/link` menjadi HTML hanya bisa lewat pipeline
 * render Next. `renderToStaticMarkup` di route handler gagal dengan "attempted
 * to call the default export ... from the server".
 *
 * Barisnya dikirim lewat query terkompresi. Blok terbesar di proyek ini menjadi
 * sekitar 1,2 kB setelah dipadatkan — jauh di bawah batas header mana pun.
 */

export const dynamic = 'force-dynamic'

export default async function BlockPreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ b?: string }>
}) {
  const { b } = await searchParams
  const row = await decodeBlockRow(b)

  if (!row) {
    /*
     * Query yang rusak menghasilkan penanda, bukan lemparan. Canvas memuat URL
     * ini di dalam iframe; halaman error Next di sana terbaca seperti seluruh
     * penyunting yang rusak, bukan seperti satu blok yang gagal.
     */
    return <div data-block-preview-error>Baris block tidak bisa dibaca.</div>
  }

  return (
    <div data-block-preview>
      <BlockRenderer blocks={[row as BlockRow]} />
    </div>
  )
}
