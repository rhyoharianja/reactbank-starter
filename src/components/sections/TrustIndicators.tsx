import type { Spacing } from '../../blocks/types'
import { Stat } from '../../components/ui/Card'
import { Section, SectionHeading } from '../../components/ui/Section'
import { trustIndicators } from '../../lib/site'

/** Deretan angka kepercayaan di dalam satu kartu putih. */

export type TrustIndicatorItem = {
  label?: string
  value?: string
}

export type TrustIndicatorsProps = {
  description?: string
  items?: TrustIndicatorItem[]
  label?: string
  spacing?: Spacing
  title?: string
}

export function TrustIndicators({
  description = 'Platform kami berdiri di atas transparansi, performa tinggi, dan keamanan tingkat institusi.',
  items = trustIndicators,
  label = 'Indikator kepercayaan',
  spacing = 'md',
  title = 'Menggerakkan masa depan keuangan digital',
}: TrustIndicatorsProps = {}) {
  if (!items?.length) {
    return null
  }

  return (
    <Section spacing={spacing} className="bg-background">
      <div className="container">
        <div className="border-border rounded-2xl border bg-white p-8 sm:p-12">
          <SectionHeading
            align="center"
            label={label}
            title={title}
            description={description}
            className="mx-auto max-w-3xl"
          />

          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item, i) => (
              <div
                key={item.label ?? i}
                className="border-border sm:border-l sm:pl-6 sm:first:border-l-0 sm:first:pl-0 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
              >
                <Stat value={item.value ?? ''} label={item.label ?? ''} tone="light" />
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
