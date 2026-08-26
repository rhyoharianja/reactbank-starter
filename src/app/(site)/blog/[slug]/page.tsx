import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { BlogCard } from '@/components/sections/BlogGrid'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import {
  type AuthorDoc,
  type CategoryDoc,
  formatDate,
  getPost,
  getPosts,
  related,
  toPostCard,
} from '@/lib/content-api'
import { RichText } from '@/lib/richText'

type Params = { slug: string }

export async function generateStaticParams(): Promise<Params[]> {
  return (await getPosts({ limit: 200 })).map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Artikel tidak ditemukan' }
  return { title: post.title, description: post.excerpt ?? undefined }
}

/** Inisial nama untuk avatar teks; maksimal dua huruf. */
const initials = (name: string): string =>
  name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const author = related<AuthorDoc>(post.author)
  const category = related<CategoryDoc>(post.category)

  /*
   * "Artikel lain" diambil dari kategori yang sama bila ada, dan jatuh ke
   * artikel terbaru bila kategorinya kosong atau hanya berisi artikel ini.
   * Daftar kosong di sidebar terbaca seperti bagian yang rusak.
   */
  const sameCategory = category ? await getPosts({ categorySlug: category.slug, limit: 4 }) : []
  const pool = sameCategory.filter((item) => item.slug !== post.slug)
  const related_ =
    pool.length > 0
      ? pool
      : (await getPosts({ limit: 4 })).filter((item) => item.slug !== post.slug)

  const body = <RichText value={post.body} />

  return (
    <>
      <PageHero
        label={category?.name}
        title={post.title}
        description={post.excerpt ?? undefined}
        breadcrumbs={[{ label: 'Blog', href: '/blog' }, { label: post.title }]}
      />

      <Section spacing="lg">
        <div className="container grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-16">
          <article className="flex flex-col gap-6">
            <p className="text-paragraph_black text-sm">
              {[formatDate(post.publishedAt), post.readingTime ? `${post.readingTime} baca` : '']
                .filter(Boolean)
                .join(' · ')}
            </p>

            {/*
              Isi artikel datang dari field rich text di CMS. Sebelumnya seluruh
              badan tulisan ditulis tetap di berkas ini, jadi setiap artikel —
              apa pun judulnya — menampilkan paragraf yang sama persis.
            */}
            {body ?? <p className="text-title_black text-xl leading-relaxed">{post.excerpt}</p>}
          </article>

          <aside className="flex flex-col gap-8">
            {author ? (
              <div className="border-border rounded-2xl border bg-white p-6">
                <h2 className="text-lg font-semibold">Penulis</h2>
                <Link href={`/blog-author/${author.slug}`} className="mt-4 flex items-start gap-4">
                  <span
                    className="bg-secondary text-primary inline-flex size-12 shrink-0 items-center justify-center rounded-full text-base font-bold"
                    aria-hidden
                  >
                    {initials(author.name)}
                  </span>
                  <span>
                    <span className="text-title_black block text-base font-semibold">
                      {author.name}
                    </span>
                    <span className="text-paragraph_black block text-sm">{author.role}</span>
                  </span>
                </Link>
              </div>
            ) : null}

            {category ? (
              <div>
                <h2 className="text-lg font-semibold">Kategori</h2>
                <Link
                  href={`/blog-genre/${category.slug}`}
                  className="bg-primary text-title_black hover:bg-secondary mt-4 inline-flex rounded-[100px] px-4 py-2 text-sm font-semibold transition-colors hover:text-white"
                >
                  {category.name}
                </Link>
              </div>
            ) : null}

            {related_.length > 0 ? (
              <div>
                <h2 className="text-lg font-semibold">Artikel lain</h2>
                <ul className="mt-4 flex flex-col gap-6">
                  {related_.map((item) => (
                    <li key={item.slug}>
                      <BlogCard post={toPostCard(item)} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </Section>
    </>
  )
}
