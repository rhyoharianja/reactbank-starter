import Link from 'next/link'

import { Story, StoryGroup } from '@/components/docs/Story'
import { cn } from '@/lib/utils'

type Block = {
  name: string
  file: string
  tone: 'terang' | 'gelap' | 'dua rona'
  interactive?: boolean
  purpose: string
  pages: { label: string; href: string }[]
}

const blocks: Block[] = [
  {
    name: 'Hero',
    file: 'Hero.tsx',
    tone: 'gelap',
    interactive: true,
    purpose: 'Hero beranda: copy di kiri, kalkulator pertumbuhan tabungan di kartu kaca.',
    pages: [{ label: 'Beranda', href: '/' }],
  },
  {
    name: 'HeroLight',
    file: 'HeroLight.tsx',
    tone: 'terang',
    interactive: true,
    purpose: 'Hero varian krem: judul di tengah, statistik animasi, marquee mitra.',
    pages: [
      { label: 'Beranda V2', href: '/home-v2' },
      { label: 'Beranda V3', href: '/home-v3' },
    ],
  },
  {
    name: 'PageHero',
    file: 'PageHero.tsx',
    tone: 'gelap',
    purpose: 'Banner standar halaman dalam: label, judul, deskripsi, breadcrumb.',
    pages: [{ label: 'Semua halaman dalam', href: '/about-us' }],
  },
  {
    name: 'About',
    file: 'About.tsx',
    tone: 'terang',
    purpose: 'Judul section di kiri, tiga kartu pilar perusahaan di kanan.',
    pages: [{ label: 'Beranda', href: '/' }],
  },
  {
    name: 'ServicesGrid',
    file: 'ServicesGrid.tsx',
    tone: 'terang',
    purpose: 'Grid enam FeatureCard produk dengan aksen berbeda.',
    pages: [
      { label: 'Beranda', href: '/' },
      { label: 'Produk & Layanan', href: '/services' },
    ],
  },
  {
    name: 'Benefits',
    file: 'Benefits.tsx',
    tone: 'gelap',
    purpose: 'Daftar keunggulan berikon centang, berdampingan dengan visual kartu debit.',
    pages: [
      { label: 'Beranda', href: '/' },
      { label: 'Produk & Layanan', href: '/services' },
    ],
  },
  {
    name: 'TrustIndicators',
    file: 'TrustIndicators.tsx',
    tone: 'terang',
    purpose: 'Empat angka kunci di dalam kartu putih dengan pemisah vertikal.',
    pages: [
      { label: 'Beranda', href: '/' },
      { label: 'Platform', href: '/platform' },
    ],
  },
  {
    name: 'LoanCalculator',
    file: 'LoanCalculator.tsx',
    tone: 'gelap',
    interactive: true,
    purpose: 'Kalkulator angsuran anuitas + donut pokok vs bunga. Ekspor panelnya juga.',
    pages: [{ label: 'Beranda', href: '/' }],
  },
  {
    name: 'SavingsCalculator',
    file: 'SavingsCalculator.tsx',
    tone: 'terang',
    interactive: true,
    purpose: 'Proyeksi tabungan dengan grafik batang per tahun.',
    pages: [{ label: 'Kalkulator Finansial', href: '/financial-tools' }],
  },
  {
    name: 'CalculatorTabs',
    file: 'CalculatorTabs.tsx',
    tone: 'gelap',
    interactive: true,
    purpose: 'Tiga kalkulator dalam satu section bertab.',
    pages: [
      { label: 'Kalkulator Finansial', href: '/financial-tools' },
      { label: 'Beranda V3', href: '/home-v3' },
    ],
  },
  {
    name: 'FxRates',
    file: 'FxRates.tsx',
    tone: 'dua rona',
    interactive: true,
    purpose:
      'Konverter mata uang + tabel kurs indikatif. Bukan section utuh, dipakai di dalam tab.',
    pages: [{ label: 'Kalkulator Finansial', href: '/financial-tools' }],
  },
  {
    name: 'EligibilityForm',
    file: 'EligibilityForm.tsx',
    tone: 'terang',
    interactive: true,
    purpose: 'Simulasi kelayakan: formulir di kiri, hasil dengan aria-live di kanan.',
    pages: [{ label: 'Simulasi Kelayakan', href: '/loan-eligibility' }],
  },
  {
    name: 'Documents',
    file: 'Documents.tsx',
    tone: 'terang',
    purpose: 'Daftar dokumen per profil pemohon dalam tab kartu.',
    pages: [{ label: 'Simulasi Kelayakan', href: '/loan-eligibility' }],
  },
  {
    name: 'CreditTiers',
    file: 'Documents.tsx',
    tone: 'terang',
    purpose: 'Tabel tingkat skor kredit terhadap rentang bunga.',
    pages: [
      { label: 'Simulasi Kelayakan', href: '/loan-eligibility' },
      { label: 'Partner', href: '/partners' },
    ],
  },
  {
    name: 'LoanCategories',
    file: 'LoanCategories.tsx',
    tone: 'terang',
    purpose: 'Empat kartu kategori kredit beserta bunga, tenor, dan plafon.',
    pages: [{ label: 'Ajukan Pinjaman', href: '/apply-loan' }],
  },
  {
    name: 'TransactionHistory',
    file: 'LoanCategories.tsx',
    tone: 'terang',
    purpose: 'Contoh riwayat mutasi memakai tabel data.',
    pages: [
      { label: 'Platform', href: '/platform' },
      { label: 'Beranda V3', href: '/home-v3' },
    ],
  },
  {
    name: 'LoanForm',
    file: 'LoanForm.tsx',
    tone: 'terang',
    interactive: true,
    purpose: 'Formulir pengajuan empat langkah dengan unggah dokumen dan toggle persetujuan.',
    pages: [{ label: 'Ajukan Pinjaman', href: '/apply-loan' }],
  },
  {
    name: 'Advantages',
    file: 'Advantages.tsx',
    tone: 'terang',
    purpose: 'Accordion bernomor di kiri, panel angka kunci di kanan.',
    pages: [
      { label: 'Ajukan Pinjaman', href: '/apply-loan' },
      { label: 'Beranda V2', href: '/home-v2' },
    ],
  },
  {
    name: 'StepFlow',
    file: 'StepFlow.tsx',
    tone: 'dua rona',
    purpose: 'Empat langkah onboarding dengan garis putus-putus vertikal.',
    pages: [
      { label: 'Partner', href: '/partners' },
      { label: 'Beranda V2', href: '/home-v2' },
    ],
  },
  {
    name: 'Awards',
    file: 'Awards.tsx',
    tone: 'terang',
    purpose: 'Daftar penghargaan sebagai accordion bernomor.',
    pages: [
      { label: 'Tentang Kami', href: '/about-us' },
      { label: 'Beranda V3', href: '/home-v3' },
    ],
  },
  {
    name: 'Team',
    file: 'Team.tsx',
    tone: 'terang',
    purpose: 'Empat kartu tim inti dengan avatar inisial.',
    pages: [{ label: 'Tentang Kami', href: '/about-us' }],
  },
  {
    name: 'CaseStudies',
    file: 'CaseStudies.tsx',
    tone: 'terang',
    purpose: 'Grid studi kasus; kartunya diekspor terpisah sebagai CaseStudyCard.',
    pages: [
      { label: 'Studi Kasus', href: '/case-study' },
      { label: 'Beranda V3', href: '/home-v3' },
    ],
  },
  {
    name: 'ClientReviews',
    file: 'ClientReviews.tsx',
    tone: 'dua rona',
    interactive: true,
    purpose: 'Ulasan nasabah dalam carousel, kartu dengan panel foto di satu sisi.',
    pages: [
      { label: 'Studi Kasus', href: '/case-study' },
      { label: 'Partner', href: '/partners' },
    ],
  },
  {
    name: 'Testimonials',
    file: 'Testimonials.tsx',
    tone: 'terang',
    purpose: 'Tiga kutipan dalam grid statis, tanpa slider.',
    pages: [
      { label: 'Beranda', href: '/' },
      { label: 'Tentang Kami', href: '/about-us' },
    ],
  },
  {
    name: 'Integrations',
    file: 'Integrations.tsx',
    tone: 'gelap',
    purpose: 'Dua baris marquee logo integrasi plus satu ajakan bertindak.',
    pages: [
      { label: 'Beranda', href: '/' },
      { label: 'Platform', href: '/platform' },
    ],
  },
  {
    name: 'SecurityProtocols',
    file: 'SecurityProtocols.tsx',
    tone: 'gelap',
    purpose: 'Empat kartu kaca bernomor berisi kontrol keamanan.',
    pages: [
      { label: 'Keamanan', href: '/security' },
      { label: 'Platform', href: '/platform' },
    ],
  },
  {
    name: 'TechStack',
    file: 'SecurityProtocols.tsx',
    tone: 'terang',
    purpose: 'Enam teknologi inti beserta perannya.',
    pages: [{ label: 'Keamanan', href: '/security' }],
  },
  {
    name: 'GlobalInfrastructure',
    file: 'GlobalInfrastructure.tsx',
    tone: 'dua rona',
    purpose: 'Daftar lokasi operasional berdampingan dengan panel peta dekoratif.',
    pages: [
      { label: 'Kontak', href: '/contact' },
      { label: 'Beranda V3', href: '/home-v3' },
    ],
  },
  {
    name: 'Faq',
    file: 'Faq.tsx',
    tone: 'dua rona',
    purpose: 'Judul + CTA di kiri, accordion FAQ di kanan. Dipakai di tujuh halaman.',
    pages: [
      { label: 'Tentang Kami', href: '/about-us' },
      { label: 'Keamanan', href: '/security' },
      { label: 'Kontak', href: '/contact' },
    ],
  },
  {
    name: 'BlogGrid',
    file: 'BlogGrid.tsx',
    tone: 'terang',
    purpose: 'Grid kartu artikel; kartunya diekspor terpisah sebagai BlogCard.',
    pages: [
      { label: 'Blog', href: '/blog' },
      { label: 'Kategori', href: '/blog-genre/kredit' },
    ],
  },
  {
    name: 'BlogPreview',
    file: 'BlogPreview.tsx',
    tone: 'terang',
    purpose: 'Cuplikan tiga artikel terbaru untuk halaman beranda.',
    pages: [
      { label: 'Beranda', href: '/' },
      { label: 'Beranda V2', href: '/home-v2' },
    ],
  },
  {
    name: 'AuthShell',
    file: 'AuthShell.tsx',
    tone: 'dua rona',
    purpose: 'Layout dua kolom: formulir di kiri, panel gelap berisi angka di kanan.',
    pages: [
      { label: 'Masuk', href: '/sign-in' },
      { label: 'Daftar', href: '/sign-up' },
    ],
  },
]

const toneClass = {
  terang: 'bg-border text-title_black',
  gelap: 'bg-secondary text-white',
  'dua rona': 'bg-primary text-title_black',
}

export function SectionBlockStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Katalog blok halaman"
        description="Blok-blok ini merangkai primitif menjadi satu section utuh. Halaman tinggal menyusunnya; tidak ada markup layout yang ditulis ulang di level halaman. Klik nama halaman untuk melihat bloknya bekerja dalam konteks."
      >
        <Story title={`${blocks.length} blok`} contained={false}>
          <div className="overflow-x-auto">
            <table className="transaction-table">
              <caption className="sr-only">Daftar blok halaman</caption>
              <thead>
                <tr>
                  <th scope="col">Blok</th>
                  <th scope="col">Rona</th>
                  <th scope="col">Kegunaan</th>
                  <th scope="col">Dipakai di</th>
                </tr>
              </thead>
              <tbody>
                {blocks.map((block) => (
                  <tr key={block.name}>
                    <td className="whitespace-nowrap">
                      <span className="text-title_black block font-mono text-sm font-semibold">
                        {block.name}
                      </span>
                      <span className="text-paragraph_black block text-xs">{block.file}</span>
                    </td>
                    <td className="whitespace-nowrap">
                      <span
                        className={cn(
                          'inline-flex rounded-[100px] px-2.5 py-1 text-xs font-semibold',
                          toneClass[block.tone],
                        )}
                      >
                        {block.tone}
                      </span>
                      {block.interactive ? (
                        <span className="text-paragraph_black mt-1 block text-xs">interaktif</span>
                      ) : null}
                    </td>
                    <td>{block.purpose}</td>
                    <td>
                      <ul className="flex flex-wrap gap-2">
                        {block.pages.map((page) => (
                          <li key={page.href}>
                            <Link
                              href={page.href}
                              className="border-border hover:border-primary text-title_black inline-flex rounded-[100px] border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors"
                            >
                              {page.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Story>
      </StoryGroup>

      <StoryGroup title="Aturan menyusun halaman">
        <Story title="Pola yang dipakai di project ini" contained={false}>
          <ul className="text-paragraph_black flex flex-col gap-3 p-6 text-base sm:p-8">
            <li>
              <strong className="text-title_black">Halaman hanya menyusun blok.</strong> Bila sebuah
              halaman butuh markup layout baru, kemungkinan blok barunya yang belum dibuat.
            </li>
            <li>
              <strong className="text-title_black">Rona bergantian.</strong> Selang-seling section
              terang dan gelap supaya halaman panjang tetap punya ritme. Dua section gelap berurutan
              hanya bila keduanya memang satu kesatuan.
            </li>
            <li>
              <strong className="text-title_black">Pakai spacing lg-md dan md-lg</strong> untuk dua
              section yang menyatu, agar jarak di antaranya tidak menumpuk jadi dua kali.
            </li>
            <li>
              <strong className="text-title_black">Konten tinggal di lib.</strong> Teks dan angka
              diambil dari <code className="font-mono">site.ts</code> atau{' '}
              <code className="font-mono">content.ts</code>, bukan ditulis di dalam blok, kecuali
              copy yang memang melekat pada blok itu.
            </li>
          </ul>
        </Story>
      </StoryGroup>
    </div>
  )
}
