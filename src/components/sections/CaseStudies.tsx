import Link from 'next/link'

import type { Spacing, TextList } from '../../blocks/types'
import { toStringList } from '../../blocks/types'
import { Section, SectionHeading } from '../../components/ui/Section'
import { caseStudies } from '../../lib/content'

/** Kartu studi kasus dengan thumbnail zoom + judul ber-underline saat hover. */

export type CaseStudyMetric = {
  label?: string
  value?: string
}

export type CaseStudyItem = {
  client?: string
  metrics?: CaseStudyMetric[]
  slug?: string
  summary?: string
  tags?: TextList
  title?: string
}

/** Gradien pengganti thumbnail selama studi kasus belum punya gambar sendiri. */
const THUMB_GRADIENT = 'linear-gradient(135deg, #14265c 0%, #114a43 55%, #d1de6f 130%)'

export function CaseStudyCard({ item }: { item: CaseStudyItem }) {
  const href = item.slug ? `/case-study/${item.slug}` : '/case-study'
  const tags = toStringList(item.tags)

  return (
    <article className="group flex h-full flex-col gap-5">
      <Link href={href} className="thumb-zoom block rounded-2xl">
        <span
          className="flex h-56 w-full items-end rounded-2xl p-6"
          style={{ background: THUMB_GRADIENT }}
        >
          <span className="text-base font-semibold text-white">{item.client}</span>
        </span>
      </Link>

      {tags.length ? (
        <ul className="flex flex-wrap gap-2.5">
          {tags.map((tag, i) => (
            <li
              key={tag ?? i}
              className="border-border text-paragraph_black rounded-[100px] border px-3 py-1 text-sm"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      <h3 className="text-xl leading-snug font-semibold">
        <Link href={href}>
          <span className="hover-underline hover-underline-primary">{item.title}</span>
        </Link>
      </h3>

      <p className="text-paragraph_black text-base">{item.summary}</p>

      {item.metrics?.length ? (
        <dl className="border-border mt-auto grid grid-cols-3 gap-3 border-t pt-5">
          {item.metrics.map((metric, i) => (
            <div key={metric.label ?? i}>
              <dt className="text-paragraph_black text-xs">{metric.label}</dt>
              <dd className="text-title_black text-base font-bold">{metric.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </article>
  )
}

export type CaseStudiesProps = {
  description?: string
  items?: CaseStudyItem[]
  label?: string
  /** Batasi jumlah kartu yang tampil; kosong berarti tampilkan semua. */
  limit?: number
  spacing?: Spacing
  title?: string
}

export function CaseStudies({
  description = 'Tiga penugasan terakhir kami, lengkap dengan angka sebelum dan sesudahnya.',
  items = caseStudies,
  label = 'Studi kasus',
  limit,
  spacing = 'lg',
  title = 'Hasil nyata dari fintech yang tumbuh cepat',
}: CaseStudiesProps = {}) {
  const shown = limit ? (items ?? []).slice(0, limit) : (items ?? [])

  return (
    <Section spacing={spacing}>
      <div className="container">
        <SectionHeading
          label={label}
          title={title}
          description={description}
          className="max-w-3xl"
        />

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {shown.map((item, i) => (
            <li key={item.slug ?? i}>
              <CaseStudyCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
