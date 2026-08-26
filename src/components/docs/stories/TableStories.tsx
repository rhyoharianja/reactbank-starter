import { PropsTable, Story, StoryGroup } from '@/components/docs/Story'
import { fxRates, transactions } from '@/lib/content'
import { cn, formatIDR } from '@/lib/utils'

export function TableStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Tabel data"
        description="Bukan komponen React, melainkan satu class CSS: .transaction-table. Kepala tabel berlatar secondary, baris genap dibedakan dengan warna border agar mudah dipindai."
      >
        <Story
          title="Riwayat transaksi"
          description="Nominal negatif memakai warna wine_berry, positif memakai navy_green."
          contained={false}
          code={`<div className="overflow-x-auto">
  <table className="transaction-table">
    <caption className="sr-only">Riwayat transaksi</caption>
    <thead>
      <tr>
        <th scope="col">ID transaksi</th>
        …
      </tr>
    </thead>
    <tbody>…</tbody>
  </table>
</div>`}
        >
          <div className="overflow-x-auto">
            <table className="transaction-table">
              <caption className="sr-only">Contoh riwayat transaksi</caption>
              <thead>
                <tr>
                  <th scope="col">ID transaksi</th>
                  <th scope="col">Tanggal</th>
                  <th scope="col">Keterangan</th>
                  <th scope="col">Nominal</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((item) => (
                  <tr key={item.reference}>
                    <td className="font-semibold whitespace-nowrap">{item.reference}</td>
                    <td className="whitespace-nowrap">{item.date}</td>
                    <td>{item.description}</td>
                    <td
                      className={cn(
                        'font-semibold whitespace-nowrap',
                        item.amount < 0 ? 'text-wine_berry' : 'text-navy_green',
                      )}
                    >
                      {item.amount > 0 ? '+' : '−'}
                      {formatIDR(Math.abs(item.amount))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Story>

        <Story
          title="Tabel kurs"
          description="Kolom angka diberi whitespace-nowrap supaya tidak terpotong saat layar sempit."
          contained={false}
        >
          <div className="overflow-x-auto">
            <table className="transaction-table">
              <caption className="sr-only">Kurs indikatif</caption>
              <thead>
                <tr>
                  <th scope="col">Mata uang</th>
                  <th scope="col">Kode</th>
                  <th scope="col">Kurs (IDR)</th>
                  <th scope="col">24 jam</th>
                </tr>
              </thead>
              <tbody>
                {fxRates.slice(0, 4).map((rate) => (
                  <tr key={rate.code}>
                    <td>{rate.name}</td>
                    <td className="font-semibold">{rate.code}</td>
                    <td className="whitespace-nowrap">{rate.rate.toLocaleString('id-ID')}</td>
                    <td
                      className={cn(
                        'font-semibold whitespace-nowrap',
                        rate.change >= 0 ? 'text-navy_green' : 'text-wine_berry',
                      )}
                    >
                      {rate.change >= 0 ? '+' : ''}
                      {rate.change.toLocaleString('id-ID', { minimumFractionDigits: 2 })}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Story>
      </StoryGroup>

      <StoryGroup title="Aturan pakai">
        <PropsTable
          rows={[
            {
              name: 'overflow-x-auto',
              type: 'wrapper',
              note: 'Wajib membungkus tabel — tabel lebar harus scroll di dalam kotaknya, bukan menggeser halaman.',
            },
            {
              name: 'caption',
              type: 'sr-only',
              note: 'Wajib. Menjelaskan isi tabel untuk pembaca layar.',
            },
            { name: 'scope="col"', type: 'th', note: 'Wajib di setiap sel kepala kolom.' },
            {
              name: 'whitespace-nowrap',
              type: 'td',
              note: 'Untuk kolom angka, tanggal, dan kode.',
            },
          ]}
        />
      </StoryGroup>
    </div>
  )
}
