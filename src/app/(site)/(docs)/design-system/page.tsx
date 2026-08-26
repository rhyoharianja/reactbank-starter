import type { Metadata } from 'next'
import Link from 'next/link'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Design System',
  description:
    'Token warna, tipografi, spacing, radius, gerak, dan utility class yang menjadi dasar seluruh antarmuka ReactBank.',
}

/* ------------------------------------------------------------------- data */

const brandColors = [
  {
    token: 'primary',
    hex: '#d1de6f',
    swatch: 'bg-primary',
    on: 'text-title_black',
    use: 'Aksi utama, aksen, angka statistik, ikon di kartu fitur.',
  },
  {
    token: 'secondary',
    hex: '#114a43',
    swatch: 'bg-secondary',
    on: 'text-white',
    use: 'Header, footer, section gelap, tombol aksi utama di latar terang.',
  },
]

const textColors = [
  {
    token: 'title_black',
    hex: '#0d0d0d',
    swatch: 'bg-title_black',
    on: 'text-white',
    use: 'Judul di latar terang.',
  },
  {
    token: 'paragraph_black',
    hex: '#404040',
    swatch: 'bg-paragraph_black',
    on: 'text-white',
    use: 'Isi teks di latar terang.',
  },
  {
    token: 'title_white',
    hex: '#ffffff',
    swatch: 'bg-white',
    on: 'text-title_black',
    use: 'Judul di latar gelap.',
  },
  {
    token: 'paragraph_white',
    hex: '#cccccc',
    swatch: 'bg-paragraph_white',
    on: 'text-title_black',
    use: 'Isi teks di latar gelap.',
  },
]

const surfaceColors = [
  {
    token: 'background',
    hex: '#fbfbfb',
    swatch: 'bg-background',
    on: 'text-title_black',
    use: 'Latar halaman.',
  },
  {
    token: 'border',
    hex: '#e5e5e5',
    swatch: 'bg-border',
    on: 'text-title_black',
    use: 'Garis kartu, pemisah, baris tabel genap.',
  },
]

const accentColors = [
  {
    token: 'cool_blue',
    hex: '#4878b5',
    swatch: 'bg-cool_blue',
    on: 'text-white',
    use: 'Kartu fitur, porsi bunga pada donut.',
  },
  {
    token: 'marine',
    hex: '#14265c',
    swatch: 'bg-marine',
    on: 'text-white',
    use: 'Kartu fitur treasury.',
  },
  {
    token: 'wine_berry',
    hex: '#621348',
    swatch: 'bg-wine_berry',
    on: 'text-white',
    use: 'Kartu fitur, nominal negatif, peringatan lunak.',
  },
  {
    token: 'navy_green',
    hex: '#3a4b05',
    swatch: 'bg-navy_green',
    on: 'text-white',
    use: 'Kartu fitur API, nominal positif.',
  },
]

const typeScale = [
  {
    name: 'Hero',
    classes: 'text-[40px] sm:text-5xl lg:text-6xl xl:text-7xl',
    size: '40 → 72 px',
    sample: 'Kendalikan masa depan finansial',
  },
  {
    name: 'H1 halaman',
    classes: 'text-4xl sm:text-5xl lg:text-6xl',
    size: '36 → 60 px',
    sample: 'Judul halaman dalam',
  },
  {
    name: 'H2 section',
    classes: 'text-3xl sm:text-4xl lg:text-5xl',
    size: '30 → 48 px',
    sample: 'Judul section',
  },
  {
    name: 'H3 kartu',
    classes: 'text-xl font-semibold',
    size: '20 px',
    sample: 'Judul kartu dan accordion',
  },
  {
    name: 'Body besar',
    classes: 'text-lg',
    size: '18 px',
    sample: 'Deskripsi section dan kutipan.',
  },
  {
    name: 'Body',
    classes: 'text-base',
    size: '16 px',
    sample: 'Teks isi, label form, dan item daftar.',
  },
  {
    name: 'Kecil',
    classes: 'text-sm',
    size: '14 px',
    sample: 'Metadata, keterangan bantu, dan catatan.',
  },
  {
    name: 'Label',
    classes: 'text-xs font-semibold tracking-[0.12em] uppercase',
    size: '12 px',
    sample: 'Label kategori section',
  },
]

const spacingTokens = [
  {
    token: '--spacing',
    value: '0.25rem (4 px)',
    note: 'Satuan dasar. Semua kelas p-*, gap-*, dan m-* adalah kelipatannya.',
  },
  {
    token: 'spacing-5.5',
    value: '1.375rem',
    note: 'Padding horizontal tombol dari breakpoint md.',
  },
  {
    token: 'spacing-12.5 / 14.5',
    value: '3.125 / 3.625rem',
    note: 'Tinggi kontrol form (50 px, lalu 58 px dari md).',
  },
  { token: 'spacing-25', value: '6.25rem', note: 'Padding section terbesar di breakpoint xl.' },
  { token: 'spacing-28.5', value: '7.125rem', note: 'Padding vertikal hero.' },
  {
    token: 'spacing-137.5 / 129.25',
    value: '34.375 / 32.3125rem',
    note: 'Lebar maksimum dua kolom hero.',
  },
]

const sectionRhythm = [
  { name: 'section-spacing-lg', mobile: '56 px', md: '80 px', lg: '96 px', xl: '100 px' },
  { name: 'section-spacing-md', mobile: '28 px', md: '40 px', lg: '50 px', xl: '50 px' },
  {
    name: 'section-spacing-lg-md',
    mobile: '56 / 28 px',
    md: '80 / 40 px',
    lg: '80 / 40 px',
    xl: '100 / 50 px',
  },
  {
    name: 'section-spacing-md-lg',
    mobile: '28 / 56 px',
    md: '40 / 80 px',
    lg: '40 / 80 px',
    xl: '50 / 100 px',
  },
]

const radii = [
  {
    name: 'Pill (100 px)',
    class: 'rounded-[100px]',
    preview: 'h-12 w-40 rounded-[100px]',
    use: 'Tombol, kontrol form, chip, badge.',
  },
  {
    name: '2xl (16 px)',
    class: 'rounded-2xl',
    preview: 'h-12 w-40 rounded-2xl',
    use: 'Kartu, panel, tabel, textarea.',
  },
  {
    name: 'xl (12 px)',
    class: 'rounded-xl',
    preview: 'h-12 w-40 rounded-xl',
    use: 'Kartu FAQ, item dropdown, kotak ikon.',
  },
  {
    name: 'full',
    class: 'rounded-full',
    preview: 'size-12 rounded-full',
    use: 'Avatar, nomor langkah, ikon bulat.',
  },
]

const utilities = [
  {
    name: 'container',
    note: 'Lebar maksimum 1280 px (1440 px dari 2xl) dengan padding responsif.',
  },
  {
    name: 'container-fluid',
    note: 'Lebar maksimum 1720 px untuk section yang hampir penuh layar.',
  },
  { name: 'section-spacing-*', note: 'Empat ritme padding vertikal section.' },
  {
    name: 'button-base + button-*',
    note: 'Tombol pill dengan efek isi-dari-bawah; tujuh varian warna.',
  },
  { name: 'nav-link', note: 'Item menu dengan garis bawah primary yang melebar saat hover.' },
  { name: 'glass-card', note: 'Kartu kaca: putih 10% + garis putih 10% + blur 34 px.' },
  { name: 'tab-pill / tab-card', note: 'Dua gaya nav tab; state aktif lewat aria-selected.' },
  { name: 'toggle-switch', note: 'Switch 40×22 px; knob bergeser 18 px saat checked.' },
  {
    name: 'transaction-table',
    note: 'Tabel data dengan kepala secondary dan baris genap berwarna border.',
  },
  {
    name: 'hover-underline',
    note: 'Garis bawah yang tumbuh dari 0% ke 100% saat kartu induk di-hover.',
  },
  { name: 'thumb-zoom', note: 'Thumbnail membesar 1,1× saat kartu induk di-hover.' },
  { name: 'marquee-track', note: 'Track baris berjalan; daftar wajib digandakan dua kali.' },
  { name: 'rotate-slow / fade-up', note: 'Ornamen berputar dan animasi masuk konten.' },
  { name: 'counter-number', note: 'tabular-nums agar lebar digit tetap selama animasi.' },
  { name: 'range-slider', note: 'Slider dengan jejak progres yang mengikuti --slider-progress.' },
]

/* ------------------------------------------------------------------ page */

export default function DesignSystemPage() {
  return (
    <div className="flex flex-col gap-20">
      <header className="flex flex-col gap-5">
        <span className="text-paragraph_black text-xs font-semibold tracking-[0.12em] uppercase">
          Design system
        </span>
        <h1 className="text-4xl leading-tight font-bold sm:text-5xl">Fondasi antarmuka</h1>
        <p className="text-paragraph_black max-w-2xl text-base sm:text-lg">
          Semua token di halaman ini didefinisikan satu kali di blok{' '}
          <code className="font-mono">@theme</code> pada{' '}
          <code className="font-mono">src/app/globals.css</code>, diekstrak dari CSS template
          sumber. Komponen tidak pernah menulis nilai warna atau spacing secara harfiah — selalu
          lewat token ini.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/storybook" variant="secondary">
            Buka Storybook
          </Button>
          <Button href="/design-system#utility" variant="outline-dark">
            Lihat Utility Class
          </Button>
        </div>
      </header>

      {/* ------------------------------------------------------------ prinsip */}
      <Block
        title="Prinsip"
        description="Empat aturan yang menentukan keputusan desain di project ini."
      >
        <div className="grid gap-6 sm:grid-cols-2">
          {[
            {
              title: 'Token dulu, nilai kemudian',
              body: 'Warna dan spacing baru harus masuk @theme lebih dulu. Nilai harfiah di komponen hanya boleh untuk ornamen sekali pakai, seperti gradien latar.',
            },
            {
              title: 'Dua rona, bukan sembarang latar',
              body: 'Setiap komponen dirancang untuk latar terang atau latar secondary. Prop tone memilih di antara keduanya; tidak ada rona ketiga.',
            },
            {
              title: 'Interaksi memakai state HTML',
              body: 'Status aktif diambil dari atribut ARIA (aria-selected, aria-expanded, aria-current), bukan class terpisah, supaya tampilan dan semantik tidak bisa berbeda.',
            },
            {
              title: 'Gerak boleh dimatikan',
              body: 'Semua animasi tunduk pada prefers-reduced-motion. Animasi yang dipicu JavaScript memeriksanya sendiri.',
            },
          ].map((item) => (
            <div key={item.title} className="border-border rounded-2xl border bg-white p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-paragraph_black mt-2 text-base">{item.body}</p>
            </div>
          ))}
        </div>
      </Block>

      {/* -------------------------------------------------------------- warna */}
      <Block
        id="warna"
        title="Warna"
        description="Dua warna merek, empat warna teks, dua permukaan, dan empat aksen. Tidak ada palet abu bertingkat — kontras dibangun dari kombinasi ini."
      >
        <div className="flex flex-col gap-10">
          <SwatchGroup title="Merek" colors={brandColors} />
          <SwatchGroup title="Teks" colors={textColors} />
          <SwatchGroup title="Permukaan" colors={surfaceColors} />
          <SwatchGroup title="Aksen" colors={accentColors} />

          <div className="border-border rounded-2xl border bg-white p-6 sm:p-8">
            <h3 className="text-lg font-semibold">Pasangan yang aman</h3>
            <ul className="text-paragraph_black mt-4 flex flex-col gap-2 text-base">
              <li>
                <strong className="text-title_black">primary</strong> selalu dipasangkan dengan teks{' '}
                <strong className="text-title_black">title_black</strong> — warnanya terlalu terang
                untuk teks putih.
              </li>
              <li>
                <strong className="text-title_black">secondary</strong> dipasangkan dengan teks
                putih atau <strong className="text-title_black">paragraph_white</strong>.
              </li>
              <li>
                Di atas <strong className="text-title_black">background</strong>, judul memakai
                title_black dan isi teks memakai paragraph_black. Jangan memakai paragraph_white di
                latar terang.
              </li>
              <li>
                Warna aksen hanya untuk blok kecil (kotak ikon, chip, deret chart), bukan untuk
                latar section.
              </li>
            </ul>
          </div>
        </div>
      </Block>

      {/* ---------------------------------------------------------- tipografi */}
      <Block
        id="tipografi"
        title="Tipografi"
        description="Satu keluarga huruf: Onest, dimuat lewat next/font dan dipetakan ke token --font-primary. Bobot yang dipakai hanya 400, 500, 600, dan 700."
      >
        <div className="flex flex-col gap-8">
          <div className="border-border overflow-hidden rounded-2xl border bg-white">
            {typeScale.map((item) => (
              <div
                key={item.name}
                className="border-border flex flex-col gap-3 border-b p-6 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <div className="sm:w-48 sm:shrink-0">
                  <p className="text-title_black text-base font-semibold">{item.name}</p>
                  <p className="text-paragraph_black text-sm">{item.size}</p>
                </div>
                <p className={cn('text-title_black min-w-0 flex-1 font-bold', item.classes)}>
                  {item.sample}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-border rounded-2xl border bg-white p-6">
              <h3 className="text-lg font-semibold">Aturan</h3>
              <ul className="text-paragraph_black mt-3 flex flex-col gap-2 text-base">
                <li>Semua heading otomatis bold dan memakai text-wrap: balance.</li>
                <li>Deskripsi section dibatasi max-w-2xl agar panjang barisnya nyaman dibaca.</li>
                <li>
                  Satu halaman hanya punya satu h1; gunakan prop `as` pada SectionHeading untuk
                  menjaga urutan.
                </li>
              </ul>
            </div>
            <div className="border-border rounded-2xl border bg-white p-6">
              <h3 className="text-lg font-semibold">Angka</h3>
              <ul className="text-paragraph_black mt-3 flex flex-col gap-2 text-base">
                <li>Angka yang dianimasikan memakai counter-number (tabular-nums).</li>
                <li>Nominal rupiah diformat lewat formatIDR() agar pemisah ribuannya konsisten.</li>
                <li>Persentase dan desimal memakai locale id-ID (koma sebagai pemisah desimal).</li>
              </ul>
            </div>
          </div>
        </div>
      </Block>

      {/* ------------------------------------------------------------ spacing */}
      <Block
        id="spacing"
        title="Spacing & ritme"
        description="Satuan dasar 4 px. Selain skala Tailwind bawaan, ada beberapa token khusus yang diambil dari template sumber."
      >
        <div className="flex flex-col gap-8">
          <div className="overflow-x-auto">
            <table className="transaction-table">
              <caption className="sr-only">Token spacing khusus</caption>
              <thead>
                <tr>
                  <th scope="col">Token</th>
                  <th scope="col">Nilai</th>
                  <th scope="col">Keterangan</th>
                </tr>
              </thead>
              <tbody>
                {spacingTokens.map((item) => (
                  <tr key={item.token}>
                    <td className="font-mono text-sm font-semibold whitespace-nowrap">
                      {item.token}
                    </td>
                    <td className="whitespace-nowrap">{item.value}</td>
                    <td>{item.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto">
            <table className="transaction-table">
              <caption className="sr-only">Ritme padding section</caption>
              <thead>
                <tr>
                  <th scope="col">Utility</th>
                  <th scope="col">Mobile</th>
                  <th scope="col">md</th>
                  <th scope="col">lg</th>
                  <th scope="col">xl</th>
                </tr>
              </thead>
              <tbody>
                {sectionRhythm.map((item) => (
                  <tr key={item.name}>
                    <td className="font-mono text-sm font-semibold whitespace-nowrap">
                      {item.name}
                    </td>
                    <td className="whitespace-nowrap">{item.mobile}</td>
                    <td className="whitespace-nowrap">{item.md}</td>
                    <td className="whitespace-nowrap">{item.lg}</td>
                    <td className="whitespace-nowrap">{item.xl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`/* Dua section yang menyatu: jangan pakai lg dua kali,
   nanti jarak di antaranya jadi dua kali lipat. */
<Section spacing="lg-md">…</Section>
<Section spacing="md-lg">…</Section>`}
          />
        </div>
      </Block>

      {/* ------------------------------------------------------------- radius */}
      <Block
        id="radius"
        title="Radius & elevasi"
        description="Empat radius saja. Bayangan dipakai sangat hemat — pemisahan antar-permukaan mengandalkan garis border, bukan elevasi."
      >
        <div className="flex flex-col gap-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {radii.map((item) => (
              <div
                key={item.name}
                className="border-border flex flex-col gap-4 rounded-2xl border bg-white p-6"
              >
                <div className={cn('bg-primary', item.preview)} aria-hidden />
                <div>
                  <p className="text-title_black text-base font-semibold">{item.name}</p>
                  <code className="text-paragraph_black font-mono text-xs">{item.class}</code>
                  <p className="text-paragraph_black mt-2 text-sm">{item.use}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="border-border rounded-2xl border bg-white p-6 shadow-[0_24px_60px_-24px_rgba(13,13,13,0.25)]">
              <h3 className="text-lg font-semibold">Bayangan dropdown</h3>
              <code className="text-paragraph_black mt-2 block font-mono text-xs">
                shadow-[0_24px_60px_-24px_rgba(13,13,13,0.25)]
              </code>
              <p className="text-paragraph_black mt-3 text-base">
                Hanya untuk lapisan yang benar-benar mengapung: panel dropdown dan mega menu.
              </p>
            </div>
            <div className="bg-secondary rounded-2xl p-6">
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-white">glass-card</h3>
                <p className="text-paragraph_white mt-2 text-base">
                  Pengganti elevasi di latar gelap: garis dan latar putih 10% plus blur 34 px.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Block>

      {/* --------------------------------------------------------------- gerak */}
      <Block
        id="gerak"
        title="Gerak"
        description="Dua durasi utama: 0,3 detik untuk perubahan warna dan 0,5 detik untuk isian tombol. Semuanya bisa dimatikan pengguna."
      >
        <div className="flex flex-col gap-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-border rounded-2xl border bg-white p-6">
              <h3 className="text-lg font-semibold">Durasi</h3>
              <ul className="text-paragraph_black mt-3 flex flex-col gap-2 text-base">
                <li>
                  <code className="font-mono">0.3s</code> — warna, garis, opasitas, rotasi chevron.
                </li>
                <li>
                  <code className="font-mono">0.5s</code> — pseudo-element tombol yang naik dari
                  bawah.
                </li>
                <li>
                  <code className="font-mono">0.7s</code> — fade-up konten hero.
                </li>
                <li>
                  <code className="font-mono">40s / 52s</code> — dua baris marquee.
                </li>
              </ul>
            </div>
            <div className="border-border rounded-2xl border bg-white p-6">
              <h3 className="text-lg font-semibold">prefers-reduced-motion</h3>
              <p className="text-paragraph_black mt-3 text-base">
                globals.css memangkas seluruh durasi animasi dan transisi menjadi 0,01 ms serta
                mematikan smooth scroll. Untuk gerak yang dipicu JavaScript, komponen memeriksanya
                sendiri: Counter langsung menampilkan nilai akhir, dan autoplay Carousel tidak
                dijalankan.
              </p>
            </div>
          </div>

          <div className="border-border flex flex-wrap items-center gap-6 rounded-2xl border bg-white p-6 sm:p-8">
            <Button variant="primary">Arahkan kursor ke sini</Button>
            <p className="text-paragraph_black text-base">
              Tombol memakai pseudo-element bulat 200% yang bergerak dari{' '}
              <code className="font-mono">top: 110%</code> ke{' '}
              <code className="font-mono">-40%</code>.
            </p>
          </div>
        </div>
      </Block>

      {/* ------------------------------------------------------------- utility */}
      <Block
        id="utility"
        title="Utility class"
        description="Ditulis di globals.css sebagai @utility atau di dalam @layer components, jadi bisa dipakai di mana saja tanpa impor."
      >
        <div className="overflow-x-auto">
          <table className="transaction-table">
            <caption className="sr-only">Daftar utility class</caption>
            <thead>
              <tr>
                <th scope="col">Class</th>
                <th scope="col">Kegunaan</th>
              </tr>
            </thead>
            <tbody>
              {utilities.map((item) => (
                <tr key={item.name}>
                  <td className="font-mono text-sm font-semibold whitespace-nowrap">{item.name}</td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <div className="border-border flex flex-wrap items-center justify-between gap-4 border-t pt-8">
        <p className="text-paragraph_black text-base">
          Lanjut ke katalog komponen untuk melihat token ini dipakai.
        </p>
        <Link href="/storybook" className="button-base button-secondary">
          Buka Storybook
        </Link>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- helpers */

function Block({
  id,
  title,
  description,
  children,
}: {
  id?: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="flex scroll-mt-28 flex-col gap-8">
      <div className="border-border flex flex-col gap-2 border-b pb-5">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="text-paragraph_black max-w-2xl text-base">{description}</p>
      </div>
      {children}
    </section>
  )
}

function SwatchGroup({
  title,
  colors,
}: {
  title: string
  colors: { token: string; hex: string; swatch: string; on: string; use: string }[]
}) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {colors.map((color) => (
          <div
            key={color.token}
            className="border-border overflow-hidden rounded-2xl border bg-white"
          >
            <div className={cn('flex h-24 items-end justify-between p-4', color.swatch, color.on)}>
              <span className="font-mono text-sm font-semibold">{color.token}</span>
              <span className="font-mono text-sm">{color.hex}</span>
            </div>
            <p className="text-paragraph_black p-4 text-base">{color.use}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
