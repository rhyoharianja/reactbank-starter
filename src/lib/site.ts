/**
 * Sumber tunggal untuk konten statis situs: navigasi, section homepage,
 * daftar layanan, testimoni, dan artikel. Komponen hanya me-render data ini,
 * jadi mengganti copy tidak perlu menyentuh markup.
 */

export const site = {
  name: 'ReactBank',
  tagline: 'Next-gen digital banking',
  email: 'hello@reactbank.id',
  phone: '+62 21 5000 1234',
  address: 'Menara Astra Lt. 21, Jl. Jend. Sudirman Kav. 5-6, Jakarta Pusat',
} as const

export type NavChild = {
  label: string
  href: string
  description?: string
}

export type NavItem = {
  label: string
  href?: string
  children?: NavChild[]
}

export const mainNav: NavItem[] = [
  {
    label: 'Beranda',
    href: '/',
  },
  {
    label: 'Perusahaan',
    children: [
      {
        label: 'Tentang Kami',
        href: '/about-us',
        description: 'Visi, misi, dan nilai perusahaan.',
      },
      { label: 'Partner', href: '/partners', description: 'Peluang kemitraan dan kolaborasi.' },
      { label: 'Platform', href: '/platform', description: 'Arsitektur dan fitur platform kami.' },
      { label: 'Keamanan', href: '/security', description: 'Proteksi data dan kepatuhan.' },
    ],
  },
  {
    label: 'Layanan',
    children: [
      { label: 'Produk & Layanan', href: '/services', description: 'Semua produk perbankan kami.' },
      {
        label: 'Kalkulator Finansial',
        href: '/financial-tools',
        description: 'Simulasi cicilan dan investasi.',
      },
      {
        label: 'Simulasi Kelayakan',
        href: '/loan-eligibility',
        description: 'Cek kelayakan pinjaman Anda.',
      },
      { label: 'Ajukan Pinjaman', href: '/apply-loan', description: 'Formulir pengajuan kredit.' },
    ],
  },
  {
    label: 'Wawasan',
    children: [
      { label: 'Blog', href: '/blog', description: 'Analisis pasar dan tren fintech.' },
      { label: 'Kontak', href: '/contact', description: 'Hubungi tim kami.' },
      { label: 'Masuk', href: '/sign-in', description: 'Akses akun Anda dengan aman.' },
    ],
  },
]

export const footerNav = [
  {
    title: 'Perusahaan',
    links: [
      { label: 'Tentang Kami', href: '/about-us' },
      { label: 'Partner', href: '/partners' },
      { label: 'Platform', href: '/platform' },
      { label: 'Keamanan', href: '/security' },
    ],
  },
  {
    title: 'Layanan',
    links: [
      { label: 'Produk & Layanan', href: '/services' },
      { label: 'Kalkulator Finansial', href: '/financial-tools' },
      { label: 'Kelayakan Pinjaman', href: '/loan-eligibility' },
      { label: 'Ajukan Pinjaman', href: '/apply-loan' },
    ],
  },
  {
    title: 'Sumber Daya',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Studi Kasus', href: '/case-study' },
      { label: 'Design System', href: '/design-system' },
      { label: 'Storybook', href: '/storybook' },
    ],
  },
]

export const heroStats = [
  { value: 4.2, suffix: ' jt', label: 'Pengguna aktif' },
  { value: 99.99, suffix: '%', label: 'Uptime sistem' },
  { value: 128, suffix: '+', label: 'Mitra institusi' },
]

export const services = [
  {
    title: 'Rekening Multi-Currency',
    description:
      'Satu rekening untuk IDR, USD, EUR, dan SGD. Tukar mata uang dengan kurs mid-market tanpa biaya tersembunyi.',
    accent: 'primary' as const,
  },
  {
    title: 'Kredit Berbasis Data',
    description:
      'Mesin skoring kami membaca arus kas riil, bukan hanya agunan, sehingga limit yang Anda dapat lebih adil.',
    accent: 'secondary' as const,
  },
  {
    title: 'Investasi Terkelola',
    description:
      'Portofolio reksa dana dan obligasi negara yang direbalancing otomatis sesuai profil risiko Anda.',
    accent: 'cool_blue' as const,
  },
  {
    title: 'Treasury untuk Bisnis',
    description:
      'Kelola likuiditas, payroll, dan pembayaran vendor lintas negara dari satu dasbor dengan approval berlapis.',
    accent: 'marine' as const,
  },
  {
    title: 'Kartu Korporat',
    description:
      'Terbitkan kartu virtual per tim dengan batas belanja, kategori, dan rekonsiliasi otomatis ke ERP.',
    accent: 'wine_berry' as const,
  },
  {
    title: 'API & Embedded Finance',
    description:
      'Sematkan pembayaran, KYC, dan disbursement ke produk Anda lewat REST API dan webhook yang stabil.',
    accent: 'navy_green' as const,
  },
]

export const benefits = [
  {
    title: 'Kepatuhan tingkat institusi',
    description: 'Terdaftar dan diawasi OJK, audit ISO 27001, serta enkripsi AES-256 end-to-end.',
  },
  {
    title: 'Settlement real-time',
    description: 'Transfer domestik tuntas di bawah 3 detik, 24 jam sehari termasuk hari libur.',
  },
  {
    title: 'Biaya transparan',
    description: 'Semua biaya ditampilkan sebelum konfirmasi. Tanpa biaya admin bulanan.',
  },
  {
    title: 'Dukungan manusia 24/7',
    description: 'Tim support berbasis Jakarta dengan waktu respons rata-rata di bawah 2 menit.',
  },
]

export const trustIndicators = [
  { value: '99,99%', label: 'Ketersediaan sistem' },
  { value: '<3 dtk', label: 'Rata-rata settlement' },
  { value: 'Rp 84 T', label: 'Volume transaksi 2025' },
  { value: 'ISO 27001', label: 'Sertifikasi keamanan' },
]

export const integrations = [
  'Xero',
  'QuickBooks',
  'SAP',
  'Odoo',
  'Shopify',
  'Midtrans',
  'Slack',
  'Google Sheets',
  'Zapier',
  'HubSpot',
  'Jurnal',
  'Accurate',
]

export const testimonials = [
  {
    quote:
      'Rekonsiliasi bulanan kami turun dari empat hari kerja menjadi setengah hari setelah pindah ke ReactBank.',
    name: 'Ayu Prameswari',
    role: 'Finance Lead, Kirana Retail',
  },
  {
    quote:
      'Limit kredit yang kami dapat mencerminkan arus kas asli. Tidak ada bank lain yang menawarkan itu ke kami.',
    name: 'Dimas Nugroho',
    role: 'Founder, Tanipedia',
  },
  {
    quote:
      'API-nya rapi dan dokumentasinya jelas. Integrasi disbursement selesai dalam dua sprint.',
    name: 'Rangga Wibowo',
    role: 'CTO, Payflow ID',
  },
]

export const posts = [
  {
    slug: 'masa-depan-ux-fintech',
    title: 'Masa depan UX fintech: dari dasbor ke keputusan',
    excerpt:
      'Antarmuka finansial berhenti sekadar menampilkan angka. Yang menang adalah produk yang memberi rekomendasi konkret.',
    category: 'Desain Produk',
    categorySlug: 'desain-produk',
    authorSlug: 'ayu-prameswari',
    date: '12 Agustus 2026',
    readingTime: '6 menit',
  },
  {
    slug: 'skoring-kredit-arus-kas',
    title: 'Kenapa skoring kredit berbasis arus kas lebih adil',
    excerpt:
      'Agunan mengukur masa lalu, arus kas mengukur kemampuan bayar hari ini. Kami bedah metodologinya.',
    category: 'Kredit',
    categorySlug: 'kredit',
    authorSlug: 'ayu-prameswari',
    date: '2 Agustus 2026',
    readingTime: '8 menit',
  },
  {
    slug: 'keamanan-berlapis',
    title: 'Anatomi keamanan berlapis di perbankan digital',
    excerpt:
      'Dari device binding sampai deteksi anomali, ini kontrol yang benar-benar menahan fraud di lapangan.',
    category: 'Keamanan',
    categorySlug: 'keamanan',
    authorSlug: 'dimas-nugroho',
    date: '24 Juli 2026',
    readingTime: '5 menit',
  },
]

/**
 * Isi mega menu "Semua Halaman" di header: satu tab per kelompok halaman,
 * mengikuti pola megamenu bertab di template sumber.
 */
export const megaMenu: { label: string; items: NavChild[] }[] = [
  {
    label: 'Perusahaan',
    items: [
      { label: 'Tentang Kami', href: '/about-us', description: 'Profil, nilai, dan tim inti.' },
      { label: 'Partner', href: '/partners', description: 'Tiga jalur kemitraan.' },
      { label: 'Platform', href: '/platform', description: 'Arsitektur dan API.' },
      { label: 'Keamanan', href: '/security', description: 'Kontrol dan sertifikasi.' },
      { label: 'Kontak', href: '/contact', description: 'Kanal bantuan dan kantor.' },
    ],
  },
  {
    label: 'Layanan Perbankan',
    items: [
      { label: 'Produk & Layanan', href: '/services', description: 'Enam pilar produk.' },
      {
        label: 'Kalkulator Finansial',
        href: '/financial-tools',
        description: 'EMI, ROI, dan kurs.',
      },
      {
        label: 'Simulasi Kelayakan',
        href: '/loan-eligibility',
        description: 'Cek plafon 60 detik.',
      },
      { label: 'Ajukan Pinjaman', href: '/apply-loan', description: 'Formulir empat langkah.' },
      { label: 'Studi Kasus', href: '/case-study', description: 'Hasil nyata dari nasabah.' },
    ],
  },
  {
    label: 'Wawasan & Akun',
    items: [
      { label: 'Blog', href: '/blog', description: 'Analisis dan catatan teknis.' },
      { label: 'Kategori Artikel', href: '/blog-genre', description: 'Telusuri per topik.' },
      { label: 'Penulis', href: '/blog-author', description: 'Profil tim penulis.' },
      { label: 'Masuk', href: '/sign-in', description: 'Akses akun Anda.' },
      { label: 'Daftar', href: '/sign-up', description: 'Buka rekening baru.' },
    ],
  },
  {
    label: 'Legal & Lainnya',
    items: [
      { label: 'Disclaimer', href: '/disclaimer', description: 'Ketentuan dan batasan.' },
      { label: 'Reset Kata Sandi', href: '/password', description: 'Pulihkan akses akun.' },
      { label: 'Halaman 404', href: '/halaman-tidak-ada', description: 'Contoh halaman error.' },
      { label: 'Beranda V2', href: '/home-v2', description: 'Variasi layout terang.' },
      { label: 'Beranda V3', href: '/home-v3', description: 'Variasi layout kalkulator.' },
    ],
  },
  {
    label: 'Dokumentasi',
    items: [
      {
        label: 'Design System',
        href: '/design-system',
        description: 'Token warna, tipografi, spacing, gerak.',
      },
      {
        label: 'Storybook',
        href: '/storybook',
        description: 'Katalog seluruh komponen.',
      },
      {
        label: 'Komponen Form',
        href: '/storybook/form',
        description: 'Sepuluh kontrol dalam satu modul.',
      },
      {
        label: 'Blok Halaman',
        href: '/storybook/sections',
        description: 'Section siap pakai dan pemakainya.',
      },
    ],
  },
]
