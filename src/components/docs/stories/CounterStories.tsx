import { PropsTable, Row, Story, StoryGroup } from '@/components/docs/Story'
import { Counter } from '@/components/ui/Counter'

export function CounterStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Dasar"
        description="Animasi berjalan satu kali, dipicu IntersectionObserver saat 40% elemen masuk viewport. Angka diformat dengan locale id-ID."
      >
        <Story
          title="Bilangan bulat dan desimal"
          code={`<Counter value={128} suffix="+" />
<Counter value={4.2} decimals={1} suffix=" jt" />
<Counter value={99.99} decimals={2} suffix="%" />`}
        >
          <Row className="gap-12">
            <span className="text-title_black text-4xl font-bold lg:text-5xl">
              <Counter value={128} suffix="+" />
            </span>
            <span className="text-title_black text-4xl font-bold lg:text-5xl">
              <Counter value={4.2} decimals={1} suffix=" jt" />
            </span>
            <span className="text-title_black text-4xl font-bold lg:text-5xl">
              <Counter value={99.99} decimals={2} suffix="%" />
            </span>
          </Row>
        </Story>

        <Story
          title="Prefiks dan durasi"
          description="Durasi bawaan 1600 ms dengan easing easeOutCubic — cepat di awal lalu melandai."
          tone="dark"
          code={`<Counter value={84} prefix="Rp " suffix=" T" duration={2400} />`}
        >
          <Row className="gap-12">
            <span className="text-primary text-4xl font-bold lg:text-5xl">
              <Counter value={84} prefix="Rp " suffix=" T" duration={2400} />
            </span>
            <span className="text-primary text-4xl font-bold lg:text-5xl">
              <Counter value={18400} suffix="/menit" />
            </span>
          </Row>
        </Story>
      </StoryGroup>

      <StoryGroup title="Properti">
        <PropsTable
          rows={[
            { name: 'value', type: 'number', note: 'Wajib. Nilai akhir animasi.' },
            {
              name: 'decimals',
              type: 'number',
              def: '0',
              note: 'Jumlah angka desimal yang ditampilkan.',
            },
            { name: 'prefix', type: 'string', def: "''", note: 'Teks sebelum angka, mis. "Rp ".' },
            {
              name: 'suffix',
              type: 'string',
              def: "''",
              note: 'Teks setelah angka, mis. "%" atau "+".',
            },
            {
              name: 'duration',
              type: 'number',
              def: '1600',
              note: 'Durasi animasi dalam milidetik.',
            },
          ]}
        />
      </StoryGroup>

      <StoryGroup title="Catatan">
        <Story title="Hal yang perlu diperhatikan" contained={false}>
          <ul className="text-paragraph_black flex flex-col gap-3 p-6 text-base sm:p-8">
            <li>
              Komponen ini menambahkan class <code className="font-mono">counter-number</code> yang
              memakai <code className="font-mono">font-variant-numeric: tabular-nums</code>, jadi
              lebar digit tetap dan angka tidak bergoyang selama animasi.
            </li>
            <li>
              Bila <code className="font-mono">prefers-reduced-motion: reduce</code> aktif, nilainya
              langsung final tanpa animasi.
            </li>
            <li>
              Ukuran dan warna teks tidak diatur di dalam komponen — bungkus dengan elemen yang
              membawa class tipografinya, seperti contoh di atas.
            </li>
            <li>
              Untuk angka yang bukan hasil hitungan (mis. &quot;ISO 27001&quot; atau &quot;&lt;3
              dtk&quot;), pakai <code className="font-mono">Stat</code> biasa, bukan Counter.
            </li>
          </ul>
        </Story>
      </StoryGroup>
    </div>
  )
}
