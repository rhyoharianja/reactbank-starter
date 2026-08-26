import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { BlockRenderer, type BlockRow } from '@/blocks/registry'
import { getPage, getPageSlugs } from '@/lib/cms'

/**
 * Halaman yang disusun dari CMS.
 *
 * Sekarang berada di ROOT: `/about-us`, `/services`, `/platform`, dan seterusnya
 * dilayani dokumen `pages`, bukan berkas route masing-masing.
 *
 * Konsekuensinya nyata dan disengaja: route dinamis ini menangkap setiap URL
 * yang tidak punya berkas — termasuk salah ketik — sehingga 404-nya datang dari
 * CMS, bukan dari aplikasi. Yang punya berkas sendiri (`/blog`, `/case-study`,
 * `/sign-in`, `/storybook`) tetap menang karena Next mendahulukan segmen statis.
 */

export const revalidate = 60

export async function generateStaticParams() {
  const slugs = await getPageSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug)
  if (!page) {
    return {}
  }
  return {
    description: page.seo?.description ?? undefined,
    title: page.seo?.title ?? page.title,
  }
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = await getPage(slug)

  if (!page) {
    notFound()
  }

  return <BlockRenderer blocks={page.layout as BlockRow[]} />
}
