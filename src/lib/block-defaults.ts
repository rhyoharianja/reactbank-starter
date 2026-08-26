/**
 * Nilai bawaan tiap section, DIBUAT ULANG oleh skrip dari berkas komponennya.
 *
 * Section yang dirender tanpa props memakai teks bawaannya sendiri. Saat halaman
 * pindah ke CMS, baris block-nya kosong: tampilannya sama, tapi editor tidak
 * bisa melihat teks yang sedang tayang sampai ia mengisinya sendiri.
 *
 * Berkas ini menutup celah itu. Nilainya DIRUJUK, bukan disalin -- string
 * diambil verbatim dari sumbernya dan daftar diimpor apa adanya, jadi tidak ada
 * teks yang bisa meleset saat berpindah.
 *
 * JANGAN disunting tangan.
 */

import {
  DEFAULT_ACTIONS as DEFAULT_ACTIONS_About,
  DEFAULT_PILLARS as DEFAULT_PILLARS_About,
} from '../components/sections/About'
import { DEFAULT_ACTIONS as DEFAULT_ACTIONS_Benefits } from '../components/sections/Benefits'
import { DEFAULT_ACTIONS as DEFAULT_ACTIONS_BlogPreview } from '../components/sections/BlogPreview'
import { DEFAULT_ROWS as DEFAULT_ROWS_CalculatorTabs } from '../components/sections/CalculatorTabs'
import { DEFAULT_TOPICS as DEFAULT_TOPICS_ContactPanel } from '../components/sections/ContactPanel'
import { DEFAULT_ACTION as DEFAULT_ACTION_Hero } from '../components/sections/Hero'
import {
  DEFAULT_ACTIONS as DEFAULT_ACTIONS_HeroLight,
  DEFAULT_STATS as DEFAULT_STATS_HeroLight,
} from '../components/sections/HeroLight'
import { DEFAULT_ACTION as DEFAULT_ACTION_LoanCategories } from '../components/sections/LoanCategories'
import {
  advantages,
  awards,
  caseStudies,
  creditTiers,
  documentGroups,
  faqs,
  fxRates,
  loanCategories,
  locations,
  onboardingSteps,
  securityProtocols,
  team,
  techStack,
  transactions,
} from '../lib/content'
import {
  benefits,
  heroStats,
  integrations,
  posts,
  services,
  testimonials,
  trustIndicators,
} from '../lib/site'

export const blockDefaults: Record<string, Record<string, unknown>> = {
  about: {
    actions: DEFAULT_ACTIONS_About,
    description:
      'Dibangun untuk generasi baru perdagangan global, platform kami menjembatani perbankan tradisional dengan aset digital — tanpa memaksa Anda memilih salah satu.',
    items: DEFAULT_PILLARS_About,
    label: 'Tentang perusahaan',
    spacing: 'lg-md',
    title: 'Layanan keuangan yang dirancang untuk cara kerja hari ini',
  },
  advantages: {
    description:
      'Empat hal yang paling sering ditanyakan calon nasabah, dijawab tanpa syarat kecil di bawah.',
    highlight: '2 hari kerja',
    highlightDetail: 'Rata-rata waktu dari pengajuan lengkap sampai penawaran final keluar.',
    items: advantages,
    label: 'Kenapa kami',
    spacing: 'md-lg',
    title: 'Yang perlu Anda tahu sebelum mengajukan',
  },
  awards: {
    description: 'Empat penghargaan terakhir yang kami terima, beserta dasar penilaiannya.',
    items: awards,
    label: 'Keunggulan industri',
    spacing: 'lg',
    title: 'Dipercaya praktisi, diakui lembaga',
  },
  benefits: {
    actions: DEFAULT_ACTIONS_Benefits,
    description:
      'Buka rekening multi-currency instan. Tukar IDR, USD, EUR, dan SGD dalam hitungan detik dengan standar keamanan tertinggi.',
    items: benefits,
    label: 'Keunggulan eksklusif',
    spacing: 'lg',
    title: 'Satu kartu untuk semua perjalanan global Anda',
    tone: 'dark',
  },
  blogGrid: {
    emptyMessage: 'Belum ada artikel untuk kategori ini.',
    items: posts,
  },
  blogPreview: {
    actions: DEFAULT_ACTIONS_BlogPreview,
    description: 'Analisis pasar, teknologi finansial, dan pembaruan strategis dari tim kami.',
    items: posts,
    label: 'Blog',
    spacing: 'lg',
    title: 'Menavigasi masa depan keuangan digital',
  },
  calculatorTabs: {
    comparisonLabel: 'Perbandingan produk',
    comparisonRows: DEFAULT_ROWS_CalculatorTabs,
    description:
      'Pilih alat yang Anda butuhkan. Semua perhitungan berjalan di peramban Anda dan tidak dikirim ke server.',
    fxLabel: 'Konversi valuta',
    htmlId: 'kalkulator',
    label: 'Kalkulator',
    loanLabel: 'Angsuran kredit',
    spacing: 'lg',
    tabsLabel: 'Jenis kalkulator',
    title: 'Alat presisi untuk peta jalan finansial Anda',
  },
  callToAction: {
    spacing: 'md-lg',
    tone: 'light',
  },
  cardGrid: {
    columns: '4',
    spacing: 'md-lg',
  },
  caseStudies: {
    description: 'Tiga penugasan terakhir kami, lengkap dengan angka sebelum dan sesudahnya.',
    items: caseStudies,
    label: 'Studi kasus',
    spacing: 'lg',
    title: 'Hasil nyata dari fintech yang tumbuh cepat',
  },
  clientReviews: {
    description: 'Tiga nasabah menjelaskan apa yang berubah setelah pindah ke ReactBank.',
    items: testimonials,
    label: 'Kisah nasabah',
    spacing: 'lg',
    title: 'Jangan percaya klaim kami saja',
    tone: 'light',
  },
  codeSample: {
    spacing: 'md-lg',
  },
  contactPanel: {
    channelsLabel: 'Kanal',
    channelsTitle: 'Cara tercepat menghubungi kami',
    formTitle: 'Kirim pesan',
    spacing: 'lg',
    submitLabel: 'Kirim Pesan',
    topics: DEFAULT_TOPICS_ContactPanel,
  },
  creditTiers: {
    description:
      'Kami tampilkan rentangnya secara terbuka supaya Anda tahu posisi dan target perbaikannya.',
    items: creditTiers,
    label: 'Tingkat performa',
    spacing: 'md',
    title: 'Bagaimana skor kredit memengaruhi bunga Anda',
  },
  documents: {
    description: 'Menyiapkan berkas yang tepat sejak awal memotong waktu proses hingga separuh.',
    groups: documentGroups,
    label: 'Dokumentasi',
    spacing: 'lg-md',
    tabsLabel: 'Profil pemohon',
    title: 'Dokumen yang perlu Anda siapkan',
  },
  eligibilityForm: {
    description: 'Isi angka apa adanya. Estimasi hanya berguna kalau datanya jujur.',
    label: 'Data Anda',
    spacing: 'lg',
    title: 'Empat pertanyaan, hasil langsung',
  },
  faq: {
    actionHref: '/contact',
    actionLabel: 'Hubungi Kami',
    description:
      'Tidak menemukan jawabannya? Tim kami membalas chat dalam dua menit pada jam kerja.',
    items: faqs,
    label: 'Pusat bantuan',
    spacing: 'lg',
    title: 'Pertanyaan Anda, terjawab',
    tone: 'light',
  },
  featureGrid: {
    columns: '3',
    spacing: 'md-lg',
    variant: 'solid',
  },
  fxRates: {
    defaultAmount: '1000',
    defaultFrom: 'USD',
    defaultTo: 'IDR',
    disclaimer: 'Kurs bersifat indikatif dan bukan kurs transaksi final.',
    rates: fxRates,
    resultLabel: 'Perkiraan hasil konversi',
    tone: 'dark',
  },
  globalInfrastructure: {
    description:
      'Empat lokasi operasional dengan tim yang memahami regulasi di wilayahnya masing-masing.',
    items: locations,
    label: 'Infrastruktur global',
    spacing: 'lg',
    title: 'Jangkauan institusional, keahlian lokal',
    tone: 'dark',
  },
  hero: {
    action: DEFAULT_ACTION_Hero,
    calculatorTitle: 'Seberapa cepat uang Anda tumbuh?',
    defaultMonthly: 2_500_000,
    defaultRate: 7,
    defaultYears: 8,
    description:
      'Kami membantu individu dan bisnis menumbuhkan aset, menekan risiko, dan mengambil keputusan lebih cepat. Mesin analitik kami membaca profil Anda secara real-time untuk membuka penawaran yang benar-benar relevan.',
    emailPlaceholder: 'Masukkan email Anda',
    label: 'Perbankan digital generasi baru',
    resultLabel: 'Estimasi nilai akhir',
    stats: heroStats,
    submitLabel: 'Mulai Sekarang',
    title: 'Kendalikan masa depan finansial Anda',
  },
  heroLight: {
    actions: DEFAULT_ACTIONS_HeroLight,
    description:
      'Rekening, kredit, dan investasi dalam satu tempat — dengan biaya yang ditampilkan sebelum Anda menekan konfirmasi.',
    label: 'Perbankan tanpa batas',
    marqueeItems: integrations,
    stats: DEFAULT_STATS_HeroLight,
    title: 'Memberdayakan masa depan finansial Anda',
  },
  integrations: {
    actionHref: '/platform',
    actionLabel: 'Jelajahi Integrasi',
    description:
      'Berhenti berpindah tab. Arsitektur open-API kami menyambungkan inti keuangan Anda dengan sistem akuntansi, ERP, dan kanal penjualan.',
    items: integrations,
    label: '200+ integrasi',
    spacing: 'lg',
    title: 'Terhubung dengan tools yang Anda pakai setiap hari',
    tone: 'dark',
  },
  loanCalculator: {
    description:
      'Transparansi adalah fondasi kepercayaan. Hitung angsuran bulanan Anda sebelum mengajukan, tanpa perlu bicara dengan sales.',
    htmlId: 'kalkulator',
    label: 'Kalkulator angsuran',
    spacing: 'lg',
    title: 'Alat presisi untuk peta jalan finansial Anda',
  },
  loanCategories: {
    action: DEFAULT_ACTION_LoanCategories,
    description:
      'Semua kategori memakai proses penilaian yang sama; yang membedakan hanya bunga, tenor, dan plafonnya.',
    htmlId: 'kategori',
    items: loanCategories,
    label: 'Pilihan pinjaman',
    spacing: 'lg-md',
    title: 'Kategori kredit yang tersedia untuk Anda',
  },
  loanForm: {
    description: 'Data yang sudah Anda isi tersimpan di peramban sampai formulir dikirim.',
    htmlId: 'formulir',
    label: 'Formulir pengajuan',
    spacing: 'lg',
    title: 'Empat langkah, bisa dilanjutkan kapan saja',
  },
  pageHero: {
    homeLabel: 'Beranda',
  },
  pricingPlans: {
    spacing: 'md-lg',
  },
  prose: {
    spacing: 'lg',
  },
  savingsCalculator: {
    description:
      'Ubah asumsinya dan grafik ikut berubah seketika. Semua perhitungan berjalan di peramban Anda.',
    htmlId: 'proyeksi',
    label: 'Proyeksi tabungan',
    spacing: 'lg',
    title: 'Lihat jalur menuju target finansial Anda',
  },
  securityProtocols: {
    description:
      'Bukan daftar janji — tiap kontrol punya jejak audit yang bisa diminta nasabah enterprise.',
    items: securityProtocols,
    label: 'Protokol keamanan',
    spacing: 'lg',
    title: 'Protokol yang bisa Anda periksa sendiri',
  },
  servicesGrid: {
    description:
      'Enam pilar produk yang bisa dipakai terpisah maupun sebagai satu sistem keuangan utuh.',
    items: services,
    label: 'Layanan utama',
    spacing: 'md-lg',
    title: 'Solusi lengkap untuk perbankan modern',
  },
  stepFlow: {
    description: 'Empat langkah, semuanya digital, tanpa kunjungan cabang.',
    items: onboardingSteps,
    label: 'Onboarding tanpa hambatan',
    spacing: 'lg',
    title: 'Perjalanan Anda ke perbankan modern, dalam hitungan menit',
    tone: 'light',
  },
  team: {
    description:
      'Tim inti kami datang dari perbankan, risiko kredit, dan rekayasa perangkat lunak.',
    items: team,
    label: 'Panduan ahli',
    spacing: 'lg',
    title: 'Orang-orang di balik keputusan finansial Anda',
  },
  techStack: {
    description:
      'Kami memilih perkakas yang bisa dioperasikan tim kecil tanpa kejutan saat trafik naik.',
    items: techStack,
    label: 'Direkayasa untuk keandalan',
    spacing: 'md-lg',
    title: 'Teknologi yang kami pakai, dan alasannya',
  },
  testimonials: {
    description:
      'Kami memberi modal, keamanan, dan pendampingan strategis yang dibutuhkan pelaku usaha untuk tumbuh.',
    items: testimonials,
    label: 'Kisah nasabah',
    spacing: 'lg',
    title: 'Dipercaya oleh generasi baru pendiri bisnis',
  },
  transactionHistory: {
    description:
      'Setiap baris punya identitas transaksi yang sama dengan yang muncul di API dan laporan.',
    items: transactions,
    label: 'Riwayat transaksi',
    spacing: 'md',
    title: 'Catatan yang bisa langsung dipindai',
  },
  trustIndicators: {
    description:
      'Platform kami berdiri di atas transparansi, performa tinggi, dan keamanan tingkat institusi.',
    items: trustIndicators,
    label: 'Indikator kepercayaan',
    spacing: 'md',
    title: 'Menggerakkan masa depan keuangan digital',
  },
  videoFeature: {
    spacing: 'md',
  },
}
