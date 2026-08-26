import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { countPostsBy, getAuthors } from '@/lib/content-api'

export const metadata: Metadata = {
  title: 'Penulis',
  description: 'Profil tim yang menulis di blog ReactBank.',
}

/** Inisial nama untuk avatar teks; maksimal dua huruf. */
const initials = (name: string): string =>
  name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)

export default async function BlogAuthorPage() {
  const [authors, counts] = await Promise.all([getAuthors(), countPostsBy('author')])

  return (
    <>
      <PageHero
        label="Penulis"
        title="Yang menulis di sini juga yang membangun produknya"
        breadcrumbs={[{ label: 'Penulis' }]}
      />

      <Section spacing="lg">
        <div className="container">
          {authors.length === 0 ? (
            <p className="text-paragraph_black text-base">Belum ada penulis.</p>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2">
              {authors.map((author) => (
                <li key={author.slug}>
                  <Link
                    href={`/blog-author/${author.slug}`}
                    className="border-border hover:border-primary group flex h-full items-start gap-5 rounded-2xl border bg-white p-6 transition-colors duration-300"
                  >
                    <span
                      className="bg-secondary text-primary inline-flex size-14 shrink-0 items-center justify-center rounded-full text-lg font-bold"
                      aria-hidden
                    >
                      {initials(author.name)}
                    </span>
                    <div>
                      <h2 className="text-xl font-semibold">
                        <span className="hover-underline">{author.name}</span>
                      </h2>
                      <p className="text-secondary text-base font-medium">{author.role}</p>
                      <p className="text-paragraph_black mt-2 text-base">{author.bio}</p>
                      <p className="text-paragraph_black mt-3 text-sm">
                        {counts.get(author.slug) ?? 0} artikel
                      </p>
                    </div>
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
