import Link from 'next/link'

import type { SectionAction, Spacing } from '../../blocks/types'
import { Button } from '../../components/ui/Button'
import { Section, SectionHeading } from '../../components/ui/Section'
import { posts } from '../../lib/site'

/**
 * Cuplikan tiga artikel terbaru di halaman depan.
 *
 * `items` sengaja menerima bentuk longgar, bukan tipe `posts` statis: sumbernya
 * bisa data statis frontend ATAU dokumen Payload, dan keduanya tidak akan
 * pernah punya bentuk yang persis sama.
 */

export type BlogPreviewItem = {
  category?: string
  date?: string
  excerpt?: string
  readingTime?: string
  slug?: string
  title?: string
}

export type BlogPreviewProps = {
  actions?: SectionAction[]
  description?: string
  items?: BlogPreviewItem[]
  label?: string
  spacing?: Spacing
  title?: string
}

export const DEFAULT_ACTIONS: SectionAction[] = [
  { href: '/blog', label: 'Semua Artikel', variant: 'outline-dark' },
]

/** Gradien pengganti thumbnail selama artikel belum punya gambar sendiri. */
const THUMB_GRADIENT = 'linear-gradient(135deg, #114a43 0%, #1c6b60 55%, #d1de6f 100%)'

export function BlogPreview({
  actions = DEFAULT_ACTIONS,
  description = 'Analisis pasar, teknologi finansial, dan pembaruan strategis dari tim kami.',
  items = posts,
  label = 'Blog',
  spacing = 'lg',
  title = 'Menavigasi masa depan keuangan digital',
}: BlogPreviewProps = {}) {
  return (
    <Section spacing={spacing}>
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading label={label} title={title} description={description} />
          {actions?.map((action, i) => (
            <Button
              key={action.label ?? i}
              href={action.href ?? '/blog'}
              variant={action.variant ?? 'outline-dark'}
            >
              {action.label}
            </Button>
          ))}
        </div>

        <ul className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-3">
          {items?.map((post, i) => (
            <li key={post.slug ?? i}>
              <article className="border-border hover:border-primary flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-colors duration-300">
                <div className="h-44 w-full" style={{ background: THUMB_GRADIENT }} aria-hidden />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="text-paragraph_black flex items-center gap-3 text-sm">
                    {post.category ? (
                      <span className="bg-primary text-title_black rounded-[100px] px-3 py-1 text-xs font-semibold">
                        {post.category}
                      </span>
                    ) : null}
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl leading-snug font-semibold">
                    {post.slug ? (
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-secondary transition-colors"
                      >
                        {post.title}
                      </Link>
                    ) : (
                      post.title
                    )}
                  </h3>
                  <p className="text-paragraph_black text-base">{post.excerpt}</p>
                  {post.readingTime ? (
                    <span className="text-paragraph_black mt-auto pt-2 text-sm">
                      {post.readingTime} baca
                    </span>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
