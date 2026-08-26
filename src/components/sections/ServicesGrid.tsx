import type { Spacing } from '../../blocks/types'
import { FeatureCard } from '../../components/ui/Card'
import { Section, SectionHeading } from '../../components/ui/Section'
import { services } from '../../lib/site'

/** Kisi kartu layanan tiga kolom. */

export type ServiceItem = {
  /** Warna aksen kartu; harus salah satu token accent design system. */
  accent?: string
  description?: string
  title?: string
}

export type ServicesGridProps = {
  description?: string
  items?: ServiceItem[]
  label?: string
  spacing?: Spacing
  title?: string
}

export function ServicesGrid({
  description = 'Enam pilar produk yang bisa dipakai terpisah maupun sebagai satu sistem keuangan utuh.',
  items = services,
  label = 'Layanan utama',
  spacing = 'md-lg',
  title = 'Solusi lengkap untuk perbankan modern',
}: ServicesGridProps = {}) {
  if (!items?.length) {
    return null
  }

  return (
    <Section spacing={spacing}>
      <div className="container">
        <SectionHeading
          align="center"
          label={label}
          title={title}
          description={description}
          className="mx-auto max-w-3xl"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {items.map((service, i) => (
            <FeatureCard
              key={service.title ?? i}
              title={service.title ?? ''}
              description={service.description ?? ''}
              accent={service.accent as never}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
