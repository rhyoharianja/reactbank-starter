/**
 * Klien REST API Payload.
 *
 * Frontend dan CMS berjalan di ORIGIN BERBEDA (`:3030` vs `:3001`), jadi setiap
 * pengambilan konten adalah permintaan lintas domain. Payload harus mendaftarkan
 * origin frontend di `cors`; tanpa itu browser memblokirnya dan halaman tampil
 * kosong tanpa error yang jelas di sisi server.
 *
 * Pengambilan dilakukan di SERVER (React Server Component), bukan di browser.
 * Konsekuensinya menguntungkan: alamat CMS boleh berupa alamat internal yang
 * tidak terekspos publik, dan token draft tidak pernah sampai ke browser.
 */

/** Alamat CMS untuk fetch dari server. */
const cmsURL = (): string =>
  process.env.CMS_URL ?? process.env.NEXT_PUBLIC_CMS_URL ?? 'http://localhost:3001'

export type PageDoc = {
  id: number | string
  layout?: { blockType?: string; id?: string }[]
  seo?: { description?: null | string; title?: null | string }
  slug: string
  title: string
  _status?: 'draft' | 'published'
}

type FindResult<T> = { docs: T[]; totalDocs: number }

/**
 * Ambil satu halaman berdasarkan slug.
 *
 * `draft` hanya dipakai oleh route preview, dan wajib membawa cookie login —
 * access control `pages` menolak draft untuk permintaan tanpa autentikasi.
 * Mengembalikan `null` alih-alih melempar: halaman yang belum ada harus menjadi
 * 404 yang rapi, bukan 500.
 */
export const getPage = async (
  slug: string,
  options: { draft?: boolean; token?: string } = {},
): Promise<null | PageDoc> => {
  const params = new URLSearchParams({
    depth: '2',
    limit: '1',
    'where[slug][equals]': slug,
  })
  if (options.draft) {
    params.set('draft', 'true')
  }

  const headers: Record<string, string> = {}
  if (options.token) {
    headers.Authorization = `JWT ${options.token}`
  }

  try {
    const res = await fetch(`${cmsURL()}/api/pages?${params.toString()}`, {
      headers,
      // Draft tidak boleh di-cache: preview harus memperlihatkan simpanan
      // terakhir, bukan versi yang kebetulan masih tersimpan di cache.
      next: options.draft ? { revalidate: 0 } : { tags: [`page:${slug}`] },
    })
    if (!res.ok) {
      return null
    }
    const data = (await res.json()) as FindResult<PageDoc>
    return data.docs?.[0] ?? null
  } catch {
    // CMS mati tidak boleh menjatuhkan frontend. Pemanggil memutuskan sendiri
    // apakah menampilkan 404 atau konten cadangan.
    return null
  }
}

/** Semua slug yang sudah terbit — dipakai untuk `generateStaticParams`. */
export const getPageSlugs = async (): Promise<string[]> => {
  try {
    const res = await fetch(
      `${cmsURL()}/api/pages?limit=200&depth=0&where[_status][equals]=published`,
      { next: { tags: ['pages'] } },
    )
    if (!res.ok) {
      return []
    }
    const data = (await res.json()) as FindResult<Pick<PageDoc, 'slug'>>
    return (data.docs ?? []).map((doc) => doc.slug).filter(Boolean)
  } catch {
    return []
  }
}

export type NavChildDoc = {
  description?: null | string
  href?: null | string
  label?: null | string
}

export type HeaderDoc = {
  action?: { href?: null | string; label?: null | string }
  mainNav?: { children?: NavChildDoc[]; href?: null | string; label?: null | string }[]
  megaMenu?: { items?: NavChildDoc[]; label?: null | string }[]
}

export type FooterDoc = {
  columns?: { links?: { href?: null | string; label?: null | string }[]; title?: null | string }[]
  note?: null | string
  socials?: { href?: null | string; label?: null | string }[]
}

export type SiteSettingsDoc = {
  contact?: { address?: null | string; email?: null | string; phone?: null | string }
  name?: null | string
  tagline?: null | string
}

/**
 * Ambil satu global.
 *
 * Mengembalikan `null` bila CMS mati atau global-nya belum pernah disimpan.
 * Pemanggil WAJIB menyediakan nilai cadangan: header tanpa navigasi bukan
 * halaman yang "kosong sedikit", ia halaman yang tidak bisa dipakai — dan itu
 * kondisi yang pasti terjadi sekali, saat global baru pertama kali dibuat.
 */
export const getGlobal = async <T>(slug: string): Promise<null | T> => {
  try {
    const res = await fetch(`${cmsURL()}/api/globals/${slug}?depth=1`, {
      next: { tags: [`global:${slug}`] },
    })
    if (!res.ok) {
      return null
    }
    return (await res.json()) as T
  } catch {
    return null
  }
}
