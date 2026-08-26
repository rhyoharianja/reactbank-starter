import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CaseStudyCard } from '@/components/sections/CaseStudies'
import { PageHero } from '@/components/sections/PageHero'
import { Stat } from '@/components/ui/Card'
import { Section, SectionHeading } from '@/components/ui/Section'
import { toStringList } from '@/blocks/types'
import { getCaseStudies, getCaseStudy, toCaseStudyCard } from '@/lib/content-api'
import { RichText } from '@/lib/richText'

type Params = { slug: string }

export async function generateStaticParams(): Promise<Params[]> {
  return (await getCaseStudies()).map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const item = await getCaseStudy(slug)
  if (!item) return { title: 'Studi kasus tidak ditemukan' }
  return { title: item.title, description: item.summary ?? undefined }
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const item = await getCaseStudy(slug)
  if (!item) notFound()

  const tags = toStringList(item.tags)
  const metrics = item.metrics ?? []
  const others = (await getCaseStudies()).filter((entry) => entry.slug !== item.slug)

  const body = <RichText value={item.body} />

  return (
    <>
      <PageHero
        label={item.industry ?? undefined}
        title={item.title}
        description={item.summary ?? undefined}
        breadcrumbs={[
          { label: 'Studi Kasus', href: '/case-study' },
          { label: item.client ?? item.title },
        ]}
      >
        {metrics.length > 0 ? (
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
            {metrics.map((metric, i) => (
              <div key={metric.label ?? i}>
                <Stat value={metric.value ?? ''} label={metric.label ?? ''} />
              </div>
            ))}
          </dl>
        ) : null}
      </PageHero>

      <Section spacing="lg">
        <div className="container grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-16">
          <article className="flex flex-col gap-6">
            {/*
              Isi datang dari field rich text di CMS. Versi sebelumnya menyusun
              narasinya dari `client`, `industry`, dan `tags` — kalimatnya
              terbaca seperti tulisan, padahal ia templat, dan setiap studi kasus
              menceritakan hal yang sama dengan kata benda yang ditukar.
            */}
            {body ?? <p className="text-title_black text-xl leading-relaxed">{item.summary}</p>}
          </article>

          <aside className="flex flex-col gap-5">
            <h2 className="text-lg font-semibold">Ringkasan</h2>
            <dl className="border-border flex flex-col gap-4 rounded-2xl border bg-white p-6">
              {item.client ? (
                <div>
                  <dt className="text-paragraph_black text-sm">Klien</dt>
                  <dd className="text-title_black text-base font-semibold">{item.client}</dd>
                </div>
              ) : null}
              {item.industry ? (
                <div>
                  <dt className="text-paragraph_black text-sm">Industri</dt>
                  <dd className="text-title_black text-base font-semibold">{item.industry}</dd>
                </div>
              ) : null}
              {tags.length > 0 ? (
                <div>
                  <dt className="text-paragraph_black text-sm">Lingkup</dt>
                  <dd className="text-title_black text-base font-semibold">{tags.join(', ')}</dd>
                </div>
              ) : null}
            </dl>
          </aside>
        </div>
      </Section>

      {others.length > 0 ? (
        <Section spacing="md-lg">
          <div className="container">
            <SectionHeading
              label="Studi kasus lain"
              title="Penugasan terkait"
              className="max-w-2xl"
            />
            <ul className="mt-10 grid gap-8 sm:grid-cols-2">
              {others.map((entry) => (
                <li key={entry.slug}>
                  <CaseStudyCard item={toCaseStudyCard(entry)} />
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}
    </>
  )
}
