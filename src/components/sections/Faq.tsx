import type { Spacing, Tone } from '../../blocks/types'
import { Accordion } from '../../components/ui/Accordion'
import { Button } from '../../components/ui/Button'
import { Section, SectionHeading } from '../../components/ui/Section'
import { faqs } from '../../lib/content'

/** Section FAQ yang dipakai berulang di banyak halaman, seperti template sumber. */

export type FaqItem = {
  answer?: string
  question?: string
}

export type FaqProps = {
  actionHref?: string
  actionLabel?: string
  description?: string
  items?: FaqItem[]
  label?: string
  /** Batasi jumlah pertanyaan yang ditampilkan. Kosong = semuanya. */
  limit?: number
  spacing?: Spacing
  title?: string
  tone?: Tone
}

export function Faq({
  actionHref = '/contact',
  actionLabel = 'Hubungi Kami',
  description = 'Tidak menemukan jawabannya? Tim kami membalas chat dalam dua menit pada jam kerja.',
  items = faqs,
  label = 'Pusat bantuan',
  limit,
  spacing = 'lg',
  title = 'Pertanyaan Anda, terjawab',
  tone = 'light',
}: FaqProps = {}) {
  const entries = (limit ? items.slice(0, limit) : items).map((faq) => ({
    content: faq.answer ?? '',
    title: faq.question ?? '',
  }))

  return (
    <Section tone={tone} spacing={spacing}>
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <SectionHeading tone={tone} label={label} title={title} description={description} />
          {actionLabel ? (
            <Button
              href={actionHref ?? '/contact'}
              variant={tone === 'dark' ? 'primary' : 'secondary'}
              className="self-start"
            >
              {actionLabel}
            </Button>
          ) : null}
        </div>

        <Accordion items={entries} tone={tone} />
      </div>
    </Section>
  )
}
