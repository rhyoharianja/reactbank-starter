import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { BlogGrid } from '@/components/sections/BlogGrid'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { getAuthor, getAuthors, getPosts, toPostCard } from '@/lib/content-api'

type Params = { slug: string }

export async function generateStaticParams(): Promise<Params[]> {
  return (await getAuthors()).map((author) => ({ slug: author.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthor(slug)
  if (!author) return { title: 'Penulis tidak ditemukan' }
  return { title: author.name, description: author.bio ?? undefined }
}

export default async function BlogAuthorDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const author = await getAuthor(slug)
  if (!author) notFound()

  const posts = await getPosts({ authorSlug: author.slug })

  return (
    <>
      <PageHero
        label={author.role ?? undefined}
        title={author.name}
        description={author.bio ?? undefined}
        breadcrumbs={[{ label: 'Penulis', href: '/blog-author' }, { label: author.name }]}
      />

      <Section spacing="lg">
        <div className="container">
          <BlogGrid
            emptyMessage="Penulis ini belum punya artikel terbit."
            items={posts.map(toPostCard)}
          />
        </div>
      </Section>
    </>
  )
}
