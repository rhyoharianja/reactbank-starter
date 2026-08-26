import type { SectionAction, Spacing } from '../../blocks/types'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Section, SectionHeading } from '../../components/ui/Section'
import { loanCategories, transactions } from '../../lib/content'
import { cn, formatIDR } from '../../lib/utils'

/** LOAN OPTIONS: kategori pinjaman beserta bunga, tenor, dan plafonnya. */

export type LoanCategoryItem = {
  limit?: string
  name?: string
  rate?: string
  tenor?: string
}

export type LoanCategoriesProps = {
  action?: SectionAction
  description?: string
  /** Anchor `id` supaya tautan "#kategori" tetap mendarat di section ini. */
  htmlId?: string
  items?: LoanCategoryItem[]
  label?: string
  spacing?: Spacing
  title?: string
}

export const DEFAULT_ACTION: SectionAction = {
  href: '/apply-loan',
  label: 'Ajukan',
  variant: 'outline-dark',
}

export function LoanCategories({
  action = DEFAULT_ACTION,
  description = 'Semua kategori memakai proses penilaian yang sama; yang membedakan hanya bunga, tenor, dan plafonnya.',
  htmlId = 'kategori',
  items = loanCategories,
  label = 'Pilihan pinjaman',
  spacing = 'lg-md',
  title = 'Kategori kredit yang tersedia untuk Anda',
}: LoanCategoriesProps = {}) {
  return (
    <Section spacing={spacing} id={htmlId}>
      <div className="container">
        <SectionHeading
          label={label}
          title={title}
          description={description}
          className="max-w-3xl"
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items?.map((category, i) => (
            <li key={category.name ?? i}>
              <Card className="flex h-full flex-col gap-4">
                <h3 className="text-xl font-semibold">{category.name}</h3>
                <dl className="flex flex-col gap-2 text-base">
                  <div className="flex justify-between gap-3">
                    <dt className="text-paragraph_black">Bunga</dt>
                    <dd className="text-title_black font-semibold">{category.rate}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-paragraph_black">Tenor</dt>
                    <dd className="text-title_black font-semibold">{category.tenor}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-paragraph_black">Plafon</dt>
                    <dd className="text-title_black font-semibold">{category.limit}</dd>
                  </div>
                </dl>
                {action?.label ? (
                  <Button
                    href={action.href ?? '/apply-loan'}
                    variant={action.variant ?? 'outline-dark'}
                    className="mt-auto w-full"
                  >
                    {action.label}
                  </Button>
                ) : null}
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

/** Contoh riwayat mutasi — memperlihatkan komponen tabel transaksi. */

export type TransactionRow = {
  amount?: number
  date?: string
  description?: string
  /**
   * Nomor rujukan transaksi.
   *
   * BUKAN `id`: Payload memakai `id` untuk identitas baris array-nya sendiri,
   * dan field bernama sama membuat nilai dari sini ditolak sebagai id yang tidak
   * sah — pesannya hanya "field is invalid: id", tanpa menyebut block mana.
   */
  reference?: string
}

export type TransactionHistoryProps = {
  description?: string
  items?: TransactionRow[]
  label?: string
  spacing?: Spacing
  title?: string
}

export function TransactionHistory({
  description = 'Setiap baris punya identitas transaksi yang sama dengan yang muncul di API dan laporan.',
  items = transactions,
  label = 'Riwayat transaksi',
  spacing = 'md',
  title = 'Catatan yang bisa langsung dipindai',
}: TransactionHistoryProps = {}) {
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
            <caption className="sr-only">Contoh riwayat transaksi rekening bisnis</caption>
            <thead>
              <tr>
                <th scope="col">ID transaksi</th>
                <th scope="col">Tanggal</th>
                <th scope="col">Keterangan</th>
                <th scope="col">Nominal</th>
              </tr>
            </thead>
            <tbody>
              {items?.map((item, i) => {
                const amount = item.amount ?? 0
                return (
                  <tr key={item.reference ?? i}>
                    <td className="font-semibold whitespace-nowrap">{item.reference}</td>
                    <td className="whitespace-nowrap">{item.date}</td>
                    <td>{item.description}</td>
                    <td
                      className={cn(
                        'font-semibold whitespace-nowrap',
                        amount < 0 ? 'text-wine_berry' : 'text-navy_green',
                      )}
                    >
                      {amount > 0 ? '+' : '−'}
                      {formatIDR(Math.abs(amount))}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  )
}
