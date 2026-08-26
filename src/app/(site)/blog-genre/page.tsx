import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { countPostsBy, getCategories } from '@/lib/content-api'

export const metadata: Metadata = {
  title: 'Kategori Artikel',
  description: 'Telusuri tulisan ReactBank berdasarkan topik.',
}

export default async function BlogGenrePage() {
  const [categories, counts] = await Promise.all([getCategories(), countPostsBy('category')])

  return (
    <>
      <PageHero
        label="Kategori"
        title="Telusuri berdasarkan topik"
        description="Topik yang paling sering kami tulis, beserta jumlah artikelnya."
        breadcrumbs={[{ label: 'Kategori Artikel' }]}
      />

      <Section spacing="lg">
        <div className="container">
          {categories.length === 0 ? (
            <p className="text-paragraph_black text-base">Belum ada kategori.</p>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/blog-genre/${category.slug}`}
                    className="border-border hover:border-primary group flex h-full flex-col gap-3 rounded-2xl border bg-white p-6 transition-colors duration-300"
                  >
                    <span className="bg-primary text-title_black self-start rounded-[100px] px-3 py-1 text-xs font-semibold">
                      {counts.get(category.slug) ?? 0} artikel
                    </span>
                    <h2 className="text-xl font-semibold">
                      <span className="hover-underline">{category.name}</span>
                    </h2>
                    <p className="text-paragraph_black text-base">{category.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Section>
    </>
  )
}
