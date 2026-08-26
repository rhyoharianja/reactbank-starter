import { PropsTable, Story, StoryGroup } from '@/components/docs/Story'
import { Card } from '@/components/ui/Card'
import { Carousel } from '@/components/ui/Carousel'

const slides = ['Satu', 'Dua', 'Tiga', 'Empat', 'Lima'].map((label) => (
  <Card key={label} className="flex h-40 items-center justify-center">
    <span className="text-2xl font-bold">{label}</span>
  </Card>
))

export function CarouselStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Dasar"
        description="Slider berbasis scroll-snap: track-nya elemen yang bisa di-scroll, jadi geser dengan jari, trackpad, atau tombol panah semuanya bekerja tanpa library."
      >
        <Story
          title="Satu slide per tampilan"
          code={`<Carousel label="Ulasan nasabah">
  {items.map((item) => <ReviewCard key={item.name} item={item} />)}
</Carousel>`}
        >
          <Carousel label="Contoh carousel">{slides}</Carousel>
        </Story>

        <Story
          title="Beberapa slide per tampilan"
          description="Atur lewat itemClassName memakai kelas basis Tailwind. Kurangi lebarnya sebesar gap agar tidak terpotong."
          code={`<Carousel
  label="Studi kasus"
  itemClassName="basis-full lg:basis-[calc(50%-0.75rem)]"
>
  {items}
</Carousel>`}
        >
          <Carousel
            label="Contoh carousel dua kolom"
            itemClassName="basis-full sm:basis-[calc(50%-0.75rem)] lg:basis-[calc(33.333%-1rem)]"
          >
            {slides}
          </Carousel>
        </Story>
      </StoryGroup>

      <StoryGroup title="Autoplay dan rona gelap">
        <Story
          title="Autoplay"
          description="Berhenti saat pointer masuk atau saat ada elemen di dalamnya menerima fokus, lalu lanjut lagi setelah keluar."
          tone="dark"
          code={`<Carousel label="Ulasan" tone="dark" autoplay interval={4000}>
  {items}
</Carousel>`}
        >
          <Carousel label="Contoh autoplay" tone="dark" autoplay interval={4000}>
            {['Satu', 'Dua', 'Tiga'].map((label) => (
              <div
                key={label}
                className="glass-card flex h-40 items-center justify-center text-2xl font-bold text-white"
              >
                {label}
              </div>
            ))}
          </Carousel>
        </Story>
      </StoryGroup>

      <StoryGroup title="Properti">
        <PropsTable
          rows={[
            {
              name: 'children',
              type: 'ReactNode[]',
              note: 'Wajib berupa array — jumlahnya menentukan jumlah titik indikator.',
            },
            { name: 'label', type: 'string', note: 'Wajib. Jadi aria-label grup carousel.' },
            {
              name: 'itemClassName',
              type: 'string',
              def: "'basis-full'",
              note: 'Lebar tiap slide.',
            },
            {
              name: 'autoplay',
              type: 'boolean',
              def: 'false',
              note: 'Jalan sendiri; berhenti saat hover atau fokus.',
            },
            {
              name: 'interval',
              type: 'number',
              def: '5000',
              note: 'Jeda autoplay dalam milidetik.',
            },
            {
              name: 'tone',
              type: "'light' | 'dark'",
              def: "'light'",
              note: 'Warna titik indikator dan panah.',
            },
          ]}
        />
      </StoryGroup>

      <StoryGroup title="Catatan">
        <Story title="Kenapa bukan Swiper" contained={false}>
          <ul className="text-paragraph_black flex flex-col gap-3 p-6 text-base sm:p-8">
            <li>
              Template sumber memakai Swiper. Di sini scroll-snap sudah cukup dan tidak menambah
              berat bundle sama sekali.
            </li>
            <li>
              Scrollbar disembunyikan lewat CSS, tetapi track-nya tetap elemen scroll asli — jadi
              geser dengan jari terasa native dan pembaca layar tetap bisa menjelajah isinya.
            </li>
            <li>
              Titik indikator ikut menyesuaikan saat pengguna menggeser manual, bukan hanya saat
              tombol panah ditekan.
            </li>
            <li>
              Autoplay tidak dijalankan bila peramban melaporkan{' '}
              <code className="font-mono">prefers-reduced-motion: reduce</code> — dicek di dalam
              komponen, karena perpindahan slide dipicu JavaScript dan tidak bisa dihentikan oleh
              aturan CSS.
            </li>
          </ul>
        </Story>
      </StoryGroup>
    </div>
  )
}
