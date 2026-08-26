import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { BlogGrid } from '@/components/sections/BlogGrid'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { getCategories, getCategory, getPosts, toPostCard } from '@/lib/content-api'

type Params = { slug: string }

export async function generateStaticParams(): Promise<Params[]> {
  // Kosong bila CMS tidak menjawab saat build: Next lalu merender rutenya
  // sesuai permintaan, bukan gagal seluruh build karena satu layanan mati.
  return (await getCategories()).map((category) => ({ slug: category.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategory(slug)
  if (!category) return { title: 'Kategori tidak ditemukan' }
  return { title: `Kategori: ${category.name}`, description: category.description ?? undefined }
}

export default async function BlogGenreDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const category = await getCategory(slug)
  if (!category) notFound()

  const posts = await getPosts({ categorySlug: category.slug })

  return (
    <>
      <PageHero
        label="Kategori"
        title={category.name}
        description={category.description ?? undefined}
        breadcrumbs={[{ label: 'Kategori Artikel', href: '/blog-genre' }, { label: category.name }]}
      />

      <Section spacing="lg">
        <div className="container">
          <BlogGrid
            emptyMessage="Belum ada artikel untuk kategori ini."
            items={posts.map(toPostCard)}
          />
        </div>
      </Section>
    </>
  )
}
