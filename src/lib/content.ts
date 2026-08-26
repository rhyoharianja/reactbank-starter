/**
 * Konten untuk komponen lanjutan (FAQ, tim, studi kasus, kurs, dokumen, dll).
 * Dipisah dari `site.ts` agar file navigasi/konten dasar tetap ringkas.
 */

export type Faq = { question: string; answer: string }

export const faqs: Faq[] = [
  {
    question: 'Berapa lama proses pembukaan rekening?',
    answer:
      'Rata-rata 15 menit. Verifikasi identitas dilakukan digital dengan pencocokan biometrik, tanpa kunjungan cabang. Rekening langsung aktif setelah verifikasi berhasil.',
  },
  {
    question: 'Apakah dana saya dijamin?',
    answer:
      'Ya. Simpanan dijamin Lembaga Penjamin Simpanan hingga Rp 2 miliar per nasabah sesuai ketentuan yang berlaku. Produk investasi tidak termasuk penjaminan LPS karena nilainya mengikuti pasar.',
  },
  {
    question: 'Bagaimana suku bunga kredit ditentukan?',
    answer:
      'Dari kombinasi riwayat arus kas, rasio cicilan terhadap penghasilan, dan tenor yang dipilih. Kami tampilkan faktor pembentuknya di halaman penawaran, jadi Anda tahu apa yang bisa diperbaiki.',
  },
  {
    question: 'Apakah ada biaya administrasi bulanan?',
    answer:
      'Tidak untuk paket Personal. Paket Business dikenakan Rp 249 ribu per bulan per badan usaha, dan seluruh biaya lain ditampilkan sebelum Anda mengonfirmasi transaksi.',
  },
  {
    question: 'Bisakah saya menutup rekening kapan saja?',
    answer:
      'Bisa, lewat aplikasi tanpa perlu menelepon. Sisa dana ditransfer ke rekening tujuan pada hari kerja yang sama jika tidak ada kewajiban yang tertunda.',
  },
  {
    question: 'Apakah tersedia API untuk developer?',
    answer:
      'Tersedia. REST API dengan idempotency key, webhook, sandbox penuh, dan SDK TypeScript. Kunci sandbox bisa dibuat sendiri dari dasbor tanpa persetujuan manual.',
  },
]

export const team = [
  { name: 'Ayu Prameswari', role: 'Chief Executive Officer', focus: 'Strategi & kemitraan' },
  { name: 'Dimas Nugroho', role: 'Chief Technology Officer', focus: 'Platform & keamanan' },
  { name: 'Rangga Wibowo', role: 'Chief Risk Officer', focus: 'Kredit & kepatuhan' },
  { name: 'Larasati Dewi', role: 'Head of Product', focus: 'Pengalaman nasabah' },
]

export const awards = [
  {
    year: '2026',
    title: 'Best Digital Bank Indonesia',
    issuer: 'Asia Banking Awards',
    detail: 'Diberikan atas kecepatan settlement dan transparansi biaya.',
  },
  {
    year: '2025',
    title: 'Fintech Product of the Year',
    issuer: 'Indonesia Fintech Summit',
    detail: 'Untuk mesin skoring kredit berbasis arus kas.',
  },
  {
    year: '2025',
    title: 'Top Employer Technology',
    issuer: 'HR Excellence ID',
    detail: 'Retensi engineer 94% dalam dua tahun berjalan.',
  },
  {
    year: '2024',
    title: 'Security Excellence',
    issuer: 'ISACA Indonesia',
    detail: 'Nol insiden kebocoran data sejak beroperasi.',
  },
]

/** Item accordion bernomor dengan panel deskripsi yang terbuka satu per satu. */
export const advantages = [
  {
    number: '01',
    title: 'Panduan kredit yang transparan',
    description:
      'Estimasi angsuran, rincian bunga, dan syarat pembiayaan tampil sebelum Anda melanjutkan. Kami ingin Anda melihat gambaran utuhnya dulu.',
  },
  {
    number: '02',
    title: 'Keputusan dalam dua hari kerja',
    description:
      'Penilaian berjalan otomatis atas data arus kas yang Anda izinkan. Tidak ada berkas fisik dan tidak ada antrean cabang.',
  },
  {
    number: '03',
    title: 'Struktur pembayaran yang fleksibel',
    description:
      'Ubah tanggal jatuh tempo, lakukan pelunasan sebagian, atau perpanjang tenor langsung dari aplikasi tanpa biaya tersembunyi.',
  },
  {
    number: '04',
    title: 'Pendampingan sampai lunas',
    description:
      'Satu relationship manager mendampingi sejak pengajuan hingga pelunasan, dengan riwayat percakapan yang tidak perlu Anda ulang.',
  },
]

export const onboardingSteps = [
  {
    number: '01',
    title: 'Verifikasi identitas digital',
    detail: 'Selesaikan KYC di bawah 2 menit dengan pemindaian biometrik. Tanpa kunjungan cabang.',
  },
  {
    number: '02',
    title: 'Hubungkan data keuangan',
    detail: 'Sambungkan rekening atau sistem akuntansi Anda agar penilaian memakai data aktual.',
  },
  {
    number: '03',
    title: 'Terima penawaran',
    detail: 'Plafon, bunga, dan tenor final muncul di dasbor untuk Anda setujui atau tolak.',
  },
  {
    number: '04',
    title: 'Mulai bertransaksi',
    detail: 'Kartu virtual aktif seketika, kartu fisik tiba dalam 3 hari kerja.',
  },
]

export type CaseStudy = {
  slug: string
  title: string
  client: string
  industry: string
  summary: string
  tags: string[]
  metrics: { label: string; value: string }[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'payout-lintas-negara-payflow',
    title: 'Merampingkan payout lintas negara untuk Payflow',
    client: 'Payflow ID',
    industry: 'Payment gateway',
    summary:
      'Payflow memproses payout ke enam negara dengan tiga penyedia berbeda. Kami menggantinya dengan satu integrasi dan rekonsiliasi otomatis.',
    tags: ['Treasury', 'API', 'Multi-currency'],
    metrics: [
      { label: 'Waktu payout', value: '-72%' },
      { label: 'Biaya per transaksi', value: '-38%' },
      { label: 'Rekonsiliasi manual', value: 'Nol' },
    ],
  },
  {
    slug: 'skoring-kredit-tanipedia',
    title: 'Membuka kredit modal kerja untuk 12 ribu petani',
    client: 'Tanipedia',
    industry: 'Agritech',
    summary:
      'Mitra petani Tanipedia tidak punya agunan formal. Kami memakai riwayat transaksi platform sebagai dasar penilaian kredit.',
    tags: ['Kredit', 'Embedded finance', 'Skoring'],
    metrics: [
      { label: 'Petani terlayani', value: '12.400' },
      { label: 'Rasio gagal bayar', value: '1,8%' },
      { label: 'Waktu persetujuan', value: '2 hari' },
    ],
  },
  {
    slug: 'infrastruktur-volume-tinggi-kirana',
    title: 'Menahan lonjakan transaksi ritel Kirana',
    client: 'Kirana Retail',
    industry: 'Ritel',
    summary:
      'Trafik puncak Kirana naik sebelas kali lipat saat kampanye. Arsitektur multi-region kami menyerapnya tanpa penurunan layanan.',
    tags: ['Infrastruktur', 'Skalabilitas', 'Rekonsiliasi'],
    metrics: [
      { label: 'Transaksi puncak', value: '18rb/menit' },
      { label: 'Uptime kampanye', value: '100%' },
      { label: 'Tutup buku bulanan', value: '4 hari → 4 jam' },
    ],
  },
]

export const locations = [
  { city: 'Jakarta', role: 'Kantor pusat', detail: 'Menara Astra Lt. 21, Sudirman' },
  { city: 'Surabaya', role: 'Operasional timur', detail: 'Pakuwon Center Lt. 12' },
  { city: 'Singapura', role: 'Treasury regional', detail: 'Marina Bay Financial Centre' },
  { city: 'Bengaluru', role: 'Pusat rekayasa', detail: 'Embassy Tech Village' },
]

export const techStack = [
  { name: 'PostgreSQL', role: 'Ledger utama' },
  { name: 'Kafka', role: 'Aliran event' },
  { name: 'Kubernetes', role: 'Orkestrasi' },
  { name: 'Rust', role: 'Mesin transaksi' },
  { name: 'TypeScript', role: 'API & antarmuka' },
  { name: 'Vault', role: 'Manajemen kunci' },
]

export const securityProtocols = [
  {
    title: 'Autentikasi berlapis',
    detail: 'TOTP, passkey, dan device binding wajib untuk semua akses pemindahan dana.',
  },
  {
    title: 'Enkripsi kunci terkelola',
    detail:
      'Kunci disimpan di HSM, dirotasi tiap 90 hari, dan tidak pernah keluar dari batas jaringan.',
  },
  {
    title: 'Pemantauan berkelanjutan',
    detail: 'Deteksi anomali memantau pola transaksi 24/7 dan menahan yang mencurigakan.',
  },
  {
    title: 'Uji tembus berkala',
    detail: 'Pengujian pihak ketiga dua kali setahun, ringkasan hasilnya tersedia untuk nasabah.',
  },
]

/** Kurs indikatif terhadap IDR — data contoh untuk komponen konverter. */
export const fxRates = [
  { code: 'USD', name: 'Dolar Amerika', rate: 15_820, change: 0.24 },
  { code: 'EUR', name: 'Euro', rate: 17_240, change: -0.11 },
  { code: 'SGD', name: 'Dolar Singapura', rate: 11_690, change: 0.08 },
  { code: 'JPY', name: 'Yen Jepang', rate: 104, change: -0.32 },
  { code: 'AUD', name: 'Dolar Australia', rate: 10_410, change: 0.17 },
  { code: 'GBP', name: 'Pound Sterling', rate: 20_150, change: 0.05 },
]

export const documentGroups = [
  {
    label: 'Karyawan tetap',
    items: [
      'KTP dan NPWP yang masih berlaku',
      'Slip gaji tiga bulan terakhir',
      'Rekening koran enam bulan terakhir',
      'Surat keterangan kerja dari perusahaan',
    ],
  },
  {
    label: 'Wirausaha',
    items: [
      'KTP, NPWP, dan NIB usaha',
      'Laporan keuangan dua tahun terakhir',
      'Rekening koran usaha 12 bulan',
      'Akta pendirian dan perubahan terakhir',
    ],
  },
  {
    label: 'Pekerja lepas',
    items: [
      'KTP dan NPWP pribadi',
      'Bukti kontrak atau invoice enam bulan',
      'Rekening koran 12 bulan terakhir',
      'Portofolio atau bukti klien aktif',
    ],
  },
  {
    label: 'Semua pemohon',
    items: [
      'Foto selfie untuk pencocokan biometrik',
      'Nomor telepon aktif untuk OTP',
      'Alamat email yang belum terdaftar',
      'Rekening tujuan pencairan atas nama sendiri',
    ],
  },
]

export const creditTiers = [
  {
    tier: 'Prima',
    score: '750 – 900',
    rate: '7,5% – 9,0%',
    detail: 'Plafon tertinggi, tanpa biaya provisi, keputusan bisa keluar di hari yang sama.',
  },
  {
    tier: 'Baik',
    score: '650 – 749',
    rate: '9,5% – 12,0%',
    detail: 'Plafon standar dengan provisi 0,5%. Mayoritas nasabah kami berada di tingkat ini.',
  },
  {
    tier: 'Cukup',
    score: '550 – 649',
    rate: '12,5% – 16,0%',
    detail: 'Perlu dokumen pendukung tambahan dan tenor maksimal 36 bulan.',
  },
  {
    tier: 'Perlu perbaikan',
    score: '< 550',
    rate: 'Ditinjau khusus',
    detail: 'Kami sarankan menurunkan rasio cicilan dulu sebelum mengajukan ulang.',
  },
]

export const loanCategories = [
  { name: 'Modal kerja', rate: 'mulai 9,5%', tenor: '6 – 36 bulan', limit: 'hingga Rp 5 M' },
  {
    name: 'Investasi usaha',
    rate: 'mulai 10,25%',
    tenor: '12 – 60 bulan',
    limit: 'hingga Rp 20 M',
  },
  { name: 'Multiguna', rate: 'mulai 11,0%', tenor: '6 – 48 bulan', limit: 'hingga Rp 500 jt' },
  { name: 'KPR', rate: 'mulai 7,75%', tenor: '5 – 25 tahun', limit: 'hingga Rp 10 M' },
]

export const transactions = [
  {
    reference: '#TRX-9902',
    date: '12 Agu 2026',
    description: 'Transfer masuk — Payflow ID',
    amount: 48_500_000,
  },
  {
    reference: '#TRX-9884',
    date: '11 Agu 2026',
    description: 'Payroll 24 karyawan',
    amount: -212_400_000,
  },
  {
    reference: '#TRX-9871',
    date: '10 Agu 2026',
    description: 'Tukar USD → IDR',
    amount: 79_100_000,
  },
  {
    reference: '#TRX-9860',
    date: '9 Agu 2026',
    description: 'Kartu korporat — AWS',
    amount: -18_240_000,
  },
  {
    reference: '#TRX-9852',
    date: '8 Agu 2026',
    description: 'Angsuran modal kerja',
    amount: -7_980_000,
  },
]

export const authors = [
  {
    slug: 'ayu-prameswari',
    name: 'Ayu Prameswari',
    role: 'Chief Executive Officer',
    bio: 'Menulis tentang strategi produk keuangan dan cara mengukur kepercayaan nasabah.',
  },
  {
    slug: 'dimas-nugroho',
    name: 'Dimas Nugroho',
    role: 'Chief Technology Officer',
    bio: 'Membahas arsitektur ledger, keamanan, dan keputusan teknis di balik platform.',
  },
]

export const categories = [
  {
    slug: 'desain-produk',
    name: 'Desain Produk',
    description: 'Antarmuka dan alur keputusan finansial.',
  },
  { slug: 'kredit', name: 'Kredit', description: 'Metodologi penilaian dan praktik pembiayaan.' },
  { slug: 'keamanan', name: 'Keamanan', description: 'Kontrol, insiden, dan kepatuhan.' },
]
