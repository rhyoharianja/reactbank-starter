import type { Spacing } from '../../blocks/types'
import { Accordion } from '../../components/ui/Accordion'
import { Section, SectionHeading } from '../../components/ui/Section'
import { advantages } from '../../lib/content'

/**
 * WHY CHOOSE US: accordion bernomor di kiri, panel visual di kanan —
 * mereplikasi blok `next-gen-accordion` di template sumber.
 */

export type AdvantageItem = {
  description?: string
  number?: string
  title?: string
}

export type AdvantagesProps = {
  description?: string
  /** Teks besar pada panel kanan. */
  highlight?: string
  highlightDetail?: string
  items?: AdvantageItem[]
  label?: string
  spacing?: Spacing
  title?: string
}

export function Advantages({
  description = 'Empat hal yang paling sering ditanyakan calon nasabah, dijawab tanpa syarat kecil di bawah.',
  highlight = '2 hari kerja',
  highlightDetail = 'Rata-rata waktu dari pengajuan lengkap sampai penawaran final keluar.',
  items = advantages,
  label = 'Kenapa kami',
  spacing = 'md-lg',
  title = 'Yang perlu Anda tahu sebelum mengajukan',
}: AdvantagesProps = {}) {
  const entries = (items ?? []).map((item, i) => ({
    content: item.description ?? '',
    // Nomor diisi otomatis bila editor mengosongkannya, supaya varian bernomor
    // tidak menampilkan celah kosong di kolom kirinya.
    number: item.number ?? String(i + 1).padStart(2, '0'),
    title: item.title ?? '',
  }))

  return (
    <Section spacing={spacing}>
      <div className="container">
        <SectionHeading
          label={label}
          title={title}
          description={description}
          className="max-w-3xl"
        />

        <div className="mt-12 grid items-start gap-10 md:grid-cols-2 lg:gap-16">
          <Accordion items={entries} variant="numbered" />

          <div
            className="relative flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl p-8"
            style={{
              background: 'linear-gradient(150deg, #114a43 0%, #1c6b60 55%, #d1de6f 130%)',
            }}
          >
            <div className="glass-card p-6">
              <p className="text-3xl font-bold text-white">{highlight}</p>
              <p className="text-paragraph_white mt-1 text-base">{highlightDetail}</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
