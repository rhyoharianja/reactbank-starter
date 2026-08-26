import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { findStory, storyEntries } from '@/components/docs/registry'

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return storyEntries.map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const entry = findStory(slug)
  if (!entry) return { title: 'Komponen tidak ditemukan' }
  return { title: `${entry.name} — Storybook`, description: entry.tagline }
}

export default async function StoryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const entry = findStory(slug)
  if (!entry) notFound()

  const index = storyEntries.findIndex((item) => item.slug === entry.slug)
  const previous = storyEntries[index - 1]
  const next = storyEntries[index + 1]

  const { Content } = entry

  return (
    <article className="flex flex-col gap-14">
      <header className="flex flex-col gap-4">
        <nav aria-label="Breadcrumb">
          <ol className="text-paragraph_black flex flex-wrap items-center gap-2 text-sm">
            <li>
              <Link href="/storybook" className="hover:text-title_black transition-colors">
                Storybook
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>{entry.category}</li>
            <li aria-hidden>/</li>
            <li className="text-title_black">{entry.name}</li>
          </ol>
        </nav>

        <h1 className="text-4xl leading-tight font-bold sm:text-5xl">{entry.name}</h1>
        <p className="text-paragraph_black max-w-2xl text-base sm:text-lg">{entry.tagline}</p>
        <code className="border-border text-paragraph_black self-start rounded-[100px] border bg-white px-4 py-2 font-mono text-xs">
          {entry.source}
        </code>
      </header>

      <Content />

      <nav
        aria-label="Komponen lain"
        className="border-border flex flex-wrap justify-between gap-4 border-t pt-8"
      >
        {previous ? (
          <Link
            href={`/storybook/${previous.slug}`}
            className="border-border hover:border-primary flex flex-col rounded-2xl border bg-white px-5 py-4 transition-colors"
          >
            <span className="text-paragraph_black text-xs">Sebelumnya</span>
            <span className="text-title_black text-base font-semibold">{previous.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/storybook/${next.slug}`}
            className="border-border hover:border-primary flex flex-col rounded-2xl border bg-white px-5 py-4 text-right transition-colors"
          >
            <span className="text-paragraph_black text-xs">Berikutnya</span>
            <span className="text-title_black text-base font-semibold">{next.name}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  )
}
