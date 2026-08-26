import type { Metadata } from 'next'
import Link from 'next/link'

import { storyCategories, storyEntries } from '@/components/docs/registry'

export const metadata: Metadata = {
  title: 'Storybook',
  description:
    'Katalog seluruh komponen ReactBank: varian, state, kode contoh, dan catatan aksesibilitas.',
}

export default function StorybookPage() {
  return (
    <div className="flex flex-col gap-14">
      <header className="flex flex-col gap-4">
        <span className="text-paragraph_black text-xs font-semibold tracking-[0.12em] uppercase">
          Storybook
        </span>
        <h1 className="text-4xl leading-tight font-bold sm:text-5xl">Katalog komponen</h1>
        <p className="text-paragraph_black max-w-2xl text-base sm:text-lg">
          {storyEntries.length} entri: setiap halaman memuat semua varian dan state komponen, kode
          yang bisa disalin, tabel properti, dan catatan aksesibilitasnya. Fondasi tokennya ada di{' '}
          <Link href="/design-system" className="text-secondary font-semibold hover:underline">
            halaman design system
          </Link>
          .
        </p>
      </header>

      {storyCategories.map((category) => {
        const entries = storyEntries.filter((entry) => entry.category === category)
        if (entries.length === 0) return null

        return (
          <section key={category} className="flex flex-col gap-6">
            <div className="border-border flex items-baseline justify-between gap-4 border-b pb-4">
              <h2 className="text-2xl font-bold">{category}</h2>
              <span className="text-paragraph_black text-sm">{entries.length} komponen</span>
            </div>

            <ul className="grid gap-6 sm:grid-cols-2">
              {entries.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    href={`/storybook/${entry.slug}`}
                    className="border-border hover:border-primary group flex h-full flex-col gap-3 rounded-2xl border bg-white p-6 transition-colors duration-300"
                  >
                    <h3 className="text-xl font-semibold">
                      <span className="hover-underline">{entry.name}</span>
                    </h3>
                    <p className="text-paragraph_black text-base">{entry.tagline}</p>
                    <code className="text-paragraph_black mt-auto pt-2 font-mono text-xs">
                      {entry.source}
                    </code>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
