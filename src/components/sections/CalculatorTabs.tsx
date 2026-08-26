import type { Spacing } from '../../blocks/types'
import { FxRates } from '../../components/sections/FxRates'
import { LoanCalculatorPanel } from '../../components/sections/LoanCalculator'
import { Section, SectionHeading } from '../../components/ui/Section'
import { Tabs } from '../../components/ui/Tabs'

/**
 * Tiga kalkulator dalam satu section bertab — struktur `calculator-tabs`
 * di template sumber (EMI, ROI, kurs) dengan nav berbentuk kapsul.
 *
 * Isi tiap tab adalah komponen, bukan data, jadi yang bisa diatur editor adalah
 * judul section, label tab, dan tab mana yang ditampilkan. Menjadikan panelnya
 * sendiri dapat dikonfigurasi berarti menyalin logika kalkulator ke Payload —
 * dan yang tersimpan di sana bukan konten, melainkan program.
 */

export type CalculatorTabsProps = {
  comparisonLabel?: string
  comparisonRows?: ComparisonRow[]
  description?: string
  fxLabel?: string
  /** Anchor `id` supaya tautan "#kalkulator" tetap mendarat di section ini. */
  htmlId?: string
  label?: string
  loanLabel?: string
  showComparison?: boolean
  showFx?: boolean
  showLoan?: boolean
  spacing?: Spacing
  tabsLabel?: string
  title?: string
}

export type ComparisonRow = {
  fee?: string
  payout?: string
  product?: string
  rate?: string
  tenor?: string
}

export const DEFAULT_ROWS: ComparisonRow[] = [
  { fee: '0,5%', payout: '1 hari', product: 'Modal kerja', rate: '9,5%', tenor: '36 bln' },
  { fee: '0,75%', payout: '2 hari', product: 'Investasi usaha', rate: '10,25%', tenor: '60 bln' },
  { fee: '1,0%', payout: '1 hari', product: 'Multiguna', rate: '11,0%', tenor: '48 bln' },
  { fee: '1,0%', payout: '14 hari', product: 'KPR', rate: '7,75%', tenor: '25 thn' },
]

export function CalculatorTabs({
  comparisonLabel = 'Perbandingan produk',
  comparisonRows = DEFAULT_ROWS,
  description = 'Pilih alat yang Anda butuhkan. Semua perhitungan berjalan di peramban Anda dan tidak dikirim ke server.',
  fxLabel = 'Konversi valuta',
  htmlId = 'kalkulator',
  label = 'Kalkulator',
  loanLabel = 'Angsuran kredit',
  showComparison = true,
  showFx = true,
  showLoan = true,
  spacing = 'lg',
  tabsLabel = 'Jenis kalkulator',
  title = 'Alat presisi untuk peta jalan finansial Anda',
}: CalculatorTabsProps = {}) {
  const tabs = [
    showLoan ? { content: <LoanCalculatorPanel />, label: loanLabel } : null,
    showFx ? { content: <FxRates tone="dark" />, label: fxLabel } : null,
    showComparison
      ? { content: <ProductComparison rows={comparisonRows} />, label: comparisonLabel }
      : null,
  ].filter((tab): tab is { content: React.ReactElement; label: string } => tab !== null)

  // Semua tab dimatikan berarti tidak ada apa pun untuk ditampilkan; section
  // kosong ber-padding terbaca sebagai bug tata letak.
  if (!tabs.length) {
    return null
  }

  return (
    <Section tone="dark" spacing={spacing} id={htmlId}>
      <div className="container">
        <SectionHeading
          tone="dark"
          label={label}
          title={title}
          description={description}
          className="max-w-3xl"
        />

        <Tabs label={tabsLabel} className="mt-12" tabs={tabs} />
      </div>
    </Section>
  )
}

function ProductComparison({ rows }: { rows?: ComparisonRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="transaction-table">
        <caption className="sr-only">Perbandingan produk kredit</caption>
        <thead>
          <tr>
            <th scope="col">Produk</th>
            <th scope="col">Bunga mulai</th>
            <th scope="col">Tenor maks.</th>
            <th scope="col">Provisi</th>
            <th scope="col">Pencairan</th>
          </tr>
        </thead>
        <tbody>
          {rows?.map((row, i) => (
            <tr key={row.product ?? i}>
              <td className="font-semibold">{row.product}</td>
              <td>{row.rate}</td>
              <td>{row.tenor}</td>
              <td>{row.fee}</td>
              <td>{row.payout}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
