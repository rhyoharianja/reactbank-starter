import type { Metadata } from 'next'
import Link from 'next/link'

import { BlogGrid } from '@/components/sections/BlogGrid'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { getCategories, getPosts, toPostCard } from '@/lib/content-api'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Analisis pasar, teknologi finansial, dan pembaruan produk dari tim ReactBank.',
}

export default async function BlogPage() {
  // Dua permintaan berbarengan, bukan berurutan: keduanya tidak saling
  // bergantung, dan menunggunya satu per satu menambah waktu tanpa alasan.
  const [categories, posts] = await Promise.all([getCategories(), getPosts()])

  return (
    <>
      <PageHero
        label="Blog"
        title="Tulisan dari tim yang membangun produknya"
        description="Bukan konten pemasaran. Kami menulis soal keputusan teknis dan finansial yang benar-benar kami ambil."
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <Section spacing="lg">
        <div className="container">
          {/* Filter kategori — mengarah ke halaman kategori masing-masing. */}
          {categories.length > 0 ? (
            <ul className="mb-10 flex flex-wrap gap-3">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/blog-genre/${category.slug}`}
                    className="border-border hover:bg-secondary hover:border-secondary text-title_black inline-flex rounded-[100px] border px-4 py-2 text-sm font-medium transition-colors hover:text-white"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}

          <BlogGrid emptyMessage="Belum ada artikel yang terbit." items={posts.map(toPostCard)} />
        </div>
      </Section>
    </>
  )
}
