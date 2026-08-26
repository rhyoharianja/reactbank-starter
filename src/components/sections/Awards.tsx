import type { Spacing } from '../../blocks/types'
import { Accordion } from '../../components/ui/Accordion'
import { Section, SectionHeading } from '../../components/ui/Section'
import { awards } from '../../lib/content'

/** INDUSTRY EXCELLENCE: daftar penghargaan sebagai accordion bernomor. */

export type AwardItem = {
  detail?: string
  issuer?: string
  title?: string
  year?: string
}

export type AwardsProps = {
  description?: string
  items?: AwardItem[]
  label?: string
  spacing?: Spacing
  title?: string
}

export function Awards({
  description = 'Empat penghargaan terakhir yang kami terima, beserta dasar penilaiannya.',
  items = awards,
  label = 'Keunggulan industri',
  spacing = 'lg',
  title = 'Dipercaya praktisi, diakui lembaga',
}: AwardsProps = {}) {
  const entries = (items ?? []).map((award, index) => ({
    // Tahun dan penerbit digabung ke judul/isi agar accordion tetap dua baris.
    // Bagian yang kosong tidak meninggalkan pemisah menggantung.
    content: [award.issuer, award.detail].filter(Boolean).join('. '),
    number: String(index + 1).padStart(2, '0'),
    title: [award.title, award.year].filter(Boolean).join(' — '),
  }))

  return (
    <Section spacing={spacing}>
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <SectionHeading label={label} title={title} description={description} />
        <Accordion items={entries} variant="numbered" />
      </div>
    </Section>
  )
}
