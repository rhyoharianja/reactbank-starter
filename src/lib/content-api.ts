import type { Post } from '@/components/sections/BlogGrid'
import type { CaseStudyItem } from '@/components/sections/CaseStudies'

/**
 * Pengambilan collection Payload untuk route blog dan studi kasus.
 *
 * Dipisah dari `cms.ts` yang hanya mengurus halaman dan global: berkas ini
 * memuat sesuatu yang berbeda sifatnya — PEMETAAN dari bentuk dokumen Payload
 * ke bentuk props komponen. Keduanya tidak sama dan tidak seharusnya sama:
 * Payload menyimpan relasi dan tanggal ISO, komponen menampilkan nama kategori
 * dan tanggal berbahasa Indonesia.
 *
 * Semua fungsi FAIL-SOFT: CMS mati mengembalikan daftar kosong, bukan lemparan.
 * Yang TIDAK dilakukan adalah jatuh ke data statis frontend — sejak konten
 * pindah ke CMS, menampilkan artikel lama yang tertanam di kode saat CMS mati
 * berarti menyajikan sesuatu yang sudah tidak benar tanpa ada yang tahu.
 */

const cmsURL = (): string =>
  process.env.CMS_URL ?? process.env.NEXT_PUBLIC_CMS_URL ?? 'http://localhost:3001'

type FindResult<T> = { docs: T[]; totalDocs: number }

/** Relasi bisa berupa id saja (depth 0) atau dokumen utuh (depth ≥ 1). */
type Relation<T> = null | number | string | T

const related = <T>(value: Relation<T> | undefined): null | T =>
  value && typeof value === 'object' ? (value as T) : null

export type CategoryDoc = {
  description?: null | string
  id: number | string
  name: string
  slug: string
}

export type AuthorDoc = {
  bio?: null | string
  id: number | string
  name: string
  role?: null | string
  slug: string
}

export type PostDoc = {
  author?: Relation<AuthorDoc>
  body?: unknown
  category?: Relation<CategoryDoc>
  excerpt?: null | string
  id: number | string
  publishedAt?: null | string
  readingTime?: null | string
  slug: string
  title: string
}

export type CaseStudyDoc = {
  body?: unknown
  client?: null | string
  id: number | string
  industry?: null | string
  metrics?: { label?: null | string; value?: null | string }[]
  slug: string
  summary?: null | string
  tags?: { value?: null | string }[]
  title: string
}

/** Satu permintaan REST; `null` bila CMS tidak menjawab. */
const get = async <T>(path: string, tag: string): Promise<null | T> => {
  try {
    const res = await fetch(`${cmsURL()}/api/${path}`, { next: { tags: [tag] } })
    if (!res.ok) {
      return null
    }
    return (await res.json()) as T
  } catch {
    return null
  }
}

const findMany = async <T>(path: string, tag: string): Promise<T[]> =>
  (await get<FindResult<T>>(path, tag))?.docs ?? []

const findOne = async <T>(path: string, tag: string): Promise<null | T> =>
  (await get<FindResult<T>>(path, tag))?.docs?.[0] ?? null

const BULAN = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

/**
 * Tanggal ISO menjadi "12 Agustus 2026".
 *
 * Ditulis sendiri, bukan `toLocaleDateString('id-ID')`: hasil `Intl` bergantung
 * pada data locale yang tersedia di runtime, dan Node bisa berbeda dari browser.
 * Untuk teks yang dirender di server lalu dihidrasi di browser, perbedaan itu
 * muncul sebagai peringatan ketidakcocokan hidrasi.
 */
export const formatDate = (iso: null | string | undefined): string => {
  if (!iso) {
    return ''
  }
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) {
    return ''
  }
  return `${date.getUTCDate()} ${BULAN[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

/** Dokumen artikel → props kartu `BlogCard`/`BlogGrid`. */
export const toPostCard = (doc: PostDoc): Post => {
  const category = related<CategoryDoc>(doc.category)
  return {
    category: category?.name ?? undefined,
    categorySlug: category?.slug ?? undefined,
    date: formatDate(doc.publishedAt),
    excerpt: doc.excerpt ?? undefined,
    readingTime: doc.readingTime ?? undefined,
    slug: doc.slug,
    title: doc.title,
  }
}

/** Dokumen studi kasus → props kartu `CaseStudyCard`. */
export const toCaseStudyCard = (doc: CaseStudyDoc): CaseStudyItem => ({
  client: doc.client ?? undefined,
  metrics: (doc.metrics ?? []).map((metric) => ({
    label: metric.label ?? undefined,
    value: metric.value ?? undefined,
  })),
  slug: doc.slug,
  summary: doc.summary ?? undefined,
  // `tags` sudah berbentuk baris `{ value }`, bentuk yang diterima `TextList`.
  tags: doc.tags ?? [],
  title: doc.title,
})

/**
 * Artikel terbit, terbaru dulu.
 *
 * `depth=1` supaya relasi kategori dan penulis ikut terbawa — tanpa itu yang
 * datang hanya id, dan kartu artikel kehilangan nama kategorinya.
 */
export const getPosts = async (
  options: { authorSlug?: string; categorySlug?: string; limit?: number } = {},
): Promise<PostDoc[]> => {
  const params = new URLSearchParams({
    depth: '1',
    limit: String(options.limit ?? 50),
    sort: '-publishedAt',
    'where[_status][equals]': 'published',
  })
  if (options.categorySlug) {
    params.set('where[category.slug][equals]', options.categorySlug)
  }
  if (options.authorSlug) {
    params.set('where[author.slug][equals]', options.authorSlug)
  }
  return findMany<PostDoc>(`posts?${params.toString()}`, 'posts')
}

export const getPost = async (slug: string): Promise<null | PostDoc> =>
  findOne<PostDoc>(
    `posts?depth=1&limit=1&where[_status][equals]=published&where[slug][equals]=${encodeURIComponent(slug)}`,
    `post:${slug}`,
  )

export const getCategories = async (): Promise<CategoryDoc[]> =>
  findMany<CategoryDoc>('categories?depth=0&limit=100&sort=name', 'categories')

export const getCategory = async (slug: string): Promise<null | CategoryDoc> =>
  findOne<CategoryDoc>(
    `categories?depth=0&limit=1&where[slug][equals]=${encodeURIComponent(slug)}`,
    `category:${slug}`,
  )

export const getAuthors = async (): Promise<AuthorDoc[]> =>
  findMany<AuthorDoc>('authors?depth=0&limit=100&sort=name', 'authors')

export const getAuthor = async (slug: string): Promise<null | AuthorDoc> =>
  findOne<AuthorDoc>(
    `authors?depth=0&limit=1&where[slug][equals]=${encodeURIComponent(slug)}`,
    `author:${slug}`,
  )

export const getCaseStudies = async (): Promise<CaseStudyDoc[]> =>
  findMany<CaseStudyDoc>(
    'case-studies?depth=0&limit=100&where[_status][equals]=published',
    'case-studies',
  )

export const getCaseStudy = async (slug: string): Promise<null | CaseStudyDoc> =>
  findOne<CaseStudyDoc>(
    `case-studies?depth=0&limit=1&where[_status][equals]=published&where[slug][equals]=${encodeURIComponent(slug)}`,
    `case-study:${slug}`,
  )

/**
 * Jumlah artikel per slug kategori atau penulis, dalam SATU permintaan.
 *
 * Cara lugasnya adalah satu permintaan `limit=0` per kategori demi membaca
 * `totalDocs`. Untuk tiga kategori itu tiga permintaan, dan angkanya tumbuh
 * seiring kategori bertambah — halaman yang sekadar menampilkan angka kecil
 * jadi menunggu belasan permintaan berantai.
 */
export const countPostsBy = async (key: 'author' | 'category'): Promise<Map<string, number>> => {
  const counts = new Map<string, number>()
  for (const post of await getPosts({ limit: 200 })) {
    const slug =
      key === 'category'
        ? related<CategoryDoc>(post.category)?.slug
        : related<AuthorDoc>(post.author)?.slug
    if (slug) {
      counts.set(slug, (counts.get(slug) ?? 0) + 1)
    }
  }
  return counts
}

export { related }
