import Link from 'next/link'

import { posts } from '../../lib/site'

/**
 * Grid kartu artikel. Kartunya diekspor terpisah karena halaman detail
 * memakainya sendiri untuk daftar "artikel terkait".
 */

export type Post = {
  category?: string
  categorySlug?: string
  date?: string
  excerpt?: string
  readingTime?: string
  slug?: string
  title?: string
}

/** Gradien pengganti thumbnail selama artikel belum punya gambar sendiri. */
const THUMB_GRADIENT = 'linear-gradient(135deg, #114a43 0%, #1c6b60 55%, #d1de6f 100%)'

/**
 * Kartu artikel dengan thumbnail yang membesar dan judul ber-underline saat
 * hover — perilaku `blog-hover-card` di template sumber.
 */
export function BlogCard({ post }: { post: Post }) {
  const href = post.slug ? `/blog/${post.slug}` : '/blog'

  return (
    <article className="border-border hover:border-primary group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-colors duration-300">
      <Link href={href} className="thumb-zoom block h-44 w-full" tabIndex={-1}>
        <span className="block h-full w-full" style={{ background: THUMB_GRADIENT }} aria-hidden />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="text-paragraph_black flex items-center gap-3 text-sm">
          {post.category ? (
            <Link
              href={post.categorySlug ? `/blog-genre/${post.categorySlug}` : '/blog'}
              className="bg-primary text-title_black hover:bg-secondary rounded-[100px] px-3 py-1 text-xs font-semibold transition-colors hover:text-white"
            >
              {post.category}
            </Link>
          ) : null}
          <span>{post.date}</span>
        </div>

        <h3 className="text-xl leading-snug font-semibold">
          <Link href={href}>
            <span className="hover-underline">{post.title}</span>
          </Link>
        </h3>

        <p className="text-paragraph_black text-base">{post.excerpt}</p>
        {post.readingTime ? (
          <span className="text-paragraph_black mt-auto pt-2 text-sm">{post.readingTime} baca</span>
        ) : null}
      </div>
    </article>
  )
}

export type BlogGridProps = {
  emptyMessage?: string
  items?: Post[]
}

export function BlogGrid({
  emptyMessage = 'Belum ada artikel untuk kategori ini.',
  items = posts,
}: BlogGridProps = {}) {
  if (!items?.length) {
    return <p className="text-paragraph_black text-base">{emptyMessage}</p>
  }

  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {items.map((post, i) => (
        <li key={post.slug ?? i}>
          <BlogCard post={post} />
        </li>
      ))}
    </ul>
  )
}
