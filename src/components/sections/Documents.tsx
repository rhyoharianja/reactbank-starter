import type { Spacing, TextList } from '../../blocks/types'
import { toStringList } from '../../blocks/types'
import { Section, SectionHeading } from '../../components/ui/Section'
import { Tabs } from '../../components/ui/Tabs'
import { creditTiers, documentGroups } from '../../lib/content'

/** DOCUMENTATION: daftar dokumen per profil pemohon, dipisah dalam tab kartu. */

export type DocumentGroup = {
  items?: TextList
  label?: string
}

export type DocumentsProps = {
  description?: string
  groups?: DocumentGroup[]
  label?: string
  spacing?: Spacing
  /** Label aksesibilitas untuk nav tab. */
  tabsLabel?: string
  title?: string
}

export function Documents({
  description = 'Menyiapkan berkas yang tepat sejak awal memotong waktu proses hingga separuh.',
  groups = documentGroups,
  label = 'Dokumentasi',
  spacing = 'lg-md',
  tabsLabel = 'Profil pemohon',
  title = 'Dokumen yang perlu Anda siapkan',
}: DocumentsProps = {}) {
  return (
    <Section spacing={spacing}>
      <div className="container">
        <SectionHeading
          label={label}
          title={title}
          description={description}
          className="max-w-3xl"
        />

        <Tabs
          label={tabsLabel}
          variant="card"
          className="mt-12"
          tabs={(groups ?? []).map((group, gi) => ({
            label: group.label ?? `Kelompok ${gi + 1}`,
            content: (
              <ul className="grid gap-6 sm:grid-cols-2">
                {toStringList(group.items).map((item, i) => (
                  <li
                    key={item ?? i}
                    className="border-border flex items-start gap-4 rounded-2xl border bg-white p-6"
                  >
                    <span
                      className="bg-primary text-title_black mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full"
                      aria-hidden
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path
                          d="m5 13 4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-paragraph_black text-base">{item}</span>
                  </li>
                ))}
              </ul>
            ),
          }))}
        />
      </div>
    </Section>
  )
}

/** PERFORMANCE TIERS: pengaruh skor kredit terhadap bunga dan plafon. */

export type CreditTierRow = {
  detail?: string
  rate?: string
  score?: string
  tier?: string
}

export type CreditTiersProps = {
  description?: string
  items?: CreditTierRow[]
  label?: string
  spacing?: Spacing
  title?: string
}

export function CreditTiers({
  description = 'Kami tampilkan rentangnya secara terbuka supaya Anda tahu posisi dan target perbaikannya.',
  items = creditTiers,
  label = 'Tingkat performa',
  spacing = 'md',
  title = 'Bagaimana skor kredit memengaruhi bunga Anda',
}: CreditTiersProps = {}) {
  return (
    <Section spacing={spacing}>
      <div className="container">
        <SectionHeading
          label={label}
          title={title}
          description={description}
          className="max-w-3xl"
        />

        <div className="mt-12 overflow-x-auto">
          <table className="transaction-table">
            <caption className="sr-only">Tingkat skor kredit dan rentang bunga</caption>
            <thead>
              <tr>
                <th scope="col">Tingkat</th>
                <th scope="col">Rentang skor</th>
                <th scope="col">Bunga</th>
                <th scope="col">Catatan</th>
              </tr>
            </thead>
            <tbody>
              {items?.map((tier, i) => (
                <tr key={tier.tier ?? i}>
                  <td className="font-semibold whitespace-nowrap">{tier.tier}</td>
                  <td className="whitespace-nowrap">{tier.score}</td>
                  <td className="whitespace-nowrap">{tier.rate}</td>
                  <td>{tier.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  )
}
