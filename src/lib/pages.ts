/**
 * Isi section yang dulu ditulis langsung di berkas halaman.
 *
 * Dipindahkan ke sini, BUKAN diketik ulang: teksnya memuat tanda baca yang mudah
 * rusak saat disalin lewat terminal (em-dash, kutip melengkung), dan satu
 * karakter yang meleset akan tersimpan ke basis data tanpa ada yang menyadarinya.
 *
 * Dipakai skrip seed CMS untuk membangun dokumen `pages`. Setelah halaman statis
 * dihapus, berkas ini tetap menjadi rujukan isi awal — bukan sumber yang dibaca
 * frontend saat tayang.
 */

/** Diambil verbatim dari halaman `/about-us`. */
export const aboutValues = [
  {
    title: 'Transparansi lebih dulu',
    description: 'Setiap biaya ditampilkan sebelum Anda menekan konfirmasi. Tanpa pengecualian.',
    accent: 'primary',
  },
  {
    title: 'Aman secara default',
    description:
      'Kontrol keamanan tidak opsional — enkripsi, device binding, dan audit selalu aktif.',
    accent: 'secondary',
  },
  {
    title: 'Berpihak pada nasabah',
    description:
      'Metrik utama kami adalah masalah nasabah yang selesai, bukan produk yang terjual.',
    accent: 'cool_blue',
  },
]

/** Diambil verbatim dari halaman `/about-us`. */
export const aboutTimeline = [
  { year: '2019', title: 'Berdiri di Jakarta', detail: 'Dimulai sebagai penyedia API pembayaran.' },
  { year: '2021', title: 'Lisensi perbankan', detail: 'Memperoleh izin dan pengawasan dari OJK.' },
  {
    year: '2023',
    title: 'Rekening multi-currency',
    detail: 'Membuka layanan IDR, USD, EUR, dan SGD.',
  },
  { year: '2026', title: '4,2 juta nasabah', detail: 'Melayani individu dan 38 ribu badan usaha.' },
]

/** Diambil verbatim dari halaman `/platform`. */
export const platformCapabilities = [
  {
    title: 'Core ledger event-sourced',
    description: 'Setiap mutasi tercatat sebagai event yang tidak bisa diubah — audit selalu utuh.',
    accent: 'secondary',
  },
  {
    title: 'API-first',
    description: 'REST + webhook dengan idempotency key, sandbox penuh, dan SDK TypeScript.',
    accent: 'primary',
  },
  {
    title: 'Observability',
    description: 'Status publik, log per transaksi, dan notifikasi insiden dalam 5 menit.',
    accent: 'cool_blue',
  },
  {
    title: 'Multi-region',
    description: 'Aktif-aktif di dua region Indonesia dengan RPO nol dan RTO di bawah 60 detik.',
    accent: 'marine',
  },
]

/** Diambil verbatim dari halaman `/platform`. */
export const platformSnippet = `curl https://api.reactbank.id/v1/transfers \\
  -H "Authorization: Bearer $REACTBANK_KEY" \\
  -H "Idempotency-Key: trf_9f31c2" \\
  -d amount=2500000 \\
  -d currency=IDR \\
  -d destination=acc_81kd02`

/** Diambil verbatim dari halaman `/security`. */
export const securityControls = [
  {
    title: 'Enkripsi menyeluruh',
    description: 'TLS 1.3 saat transit, AES-256 saat diam, kunci dirotasi otomatis tiap 90 hari.',
    accent: 'secondary',
  },
  {
    title: 'Device binding',
    description: 'Perangkat baru wajib verifikasi dua faktor sebelum bisa memindahkan dana.',
    accent: 'primary',
  },
  {
    title: 'Deteksi anomali',
    description: 'Model perilaku menandai transaksi tidak wajar dan menahannya untuk konfirmasi.',
    accent: 'cool_blue',
  },
  {
    title: 'Pemisahan dana',
    description: 'Dana nasabah dipisah dari kas operasional dan direkonsiliasi harian.',
    accent: 'navy_green',
  },
]

/** Diambil verbatim dari halaman `/security`. */
export const securityCertifications = [
  { title: 'ISO/IEC 27001:2022', detail: 'Sistem manajemen keamanan informasi, diaudit tahunan.' },
  { title: 'PCI DSS Level 1', detail: 'Untuk penerbitan dan pemrosesan kartu.' },
  { title: 'Diawasi OJK', detail: 'Dana simpanan dijamin LPS hingga Rp 2 miliar per nasabah.' },
  { title: 'SOC 2 Type II', detail: 'Laporan tersedia atas permintaan untuk nasabah enterprise.' },
]

/** Diambil verbatim dari halaman `/partners`. */
export const partnerTracks = [
  {
    title: 'Referral',
    description: 'Komisi berulang untuk setiap nasabah bisnis yang Anda bawa dan bertahan.',
    accent: 'primary',
  },
  {
    title: 'Technology partner',
    description: 'Integrasikan produk Anda dengan API kami dan tampil di direktori integrasi.',
    accent: 'cool_blue',
  },
  {
    title: 'Embedded finance',
    description: 'Terbitkan rekening dan kartu berlabel merek Anda di atas lisensi kami.',
    accent: 'secondary',
  },
]

/** Diambil verbatim dari halaman `/financial-tools`. */
export const calculatorNotes = [
  {
    title: 'Metode anuitas',
    detail:
      'Angsuran dihitung tetap sepanjang tenor. Porsi bunga besar di awal, porsi pokok membesar seiring waktu.',
  },
  {
    title: 'Bukan penawaran',
    detail: 'Hasil simulasi adalah estimasi. Suku bunga final ditentukan setelah penilaian kredit.',
  },
  {
    title: 'Belum termasuk biaya',
    detail: 'Biaya provisi, asuransi, dan administrasi tidak dimasukkan dalam perhitungan ini.',
  },
]

/** Diambil verbatim dari halaman `/apply-loan`. */
export const applySteps = [
  { title: 'Isi formulir', detail: 'Sekitar 8 menit, bisa disimpan dan dilanjutkan.' },
  { title: 'Verifikasi', detail: 'Kami cocokkan data dengan rekening dan dokumen usaha.' },
  { title: 'Penawaran', detail: 'Anda menerima plafon, bunga, dan tenor final untuk disetujui.' },
  { title: 'Pencairan', detail: 'Dana masuk maksimal 1 hari kerja setelah tanda tangan digital.' },
]

/** Diambil verbatim dari halaman `/services`. */
export const servicePlans = [
  {
    name: 'Personal',
    price: 'Gratis',
    note: 'Tanpa biaya admin bulanan',
    features: [
      'Rekening IDR + 1 mata uang asing',
      'Transfer domestik gratis 25x/bulan',
      'Kartu debit virtual & fisik',
      'Reksa dana mulai Rp 100 ribu',
    ],
    variant: 'outline',
  },
  {
    name: 'Business',
    price: 'Rp 249rb',
    note: 'per bulan, per badan usaha',
    features: [
      'Rekening 4 mata uang',
      'Approval berlapis & sub-akun tim',
      'Payroll otomatis hingga 200 karyawan',
      'Integrasi akuntansi & ERP',
    ],
    variant: 'solid',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Kustom',
    note: 'Termasuk SLA dan dukungan khusus',
    features: [
      'Limit transaksi tanpa plafon standar',
      'Dedicated relationship manager',
      'Akses API tanpa rate-limit publik',
      'Audit & reporting sesuai kebutuhan',
    ],
    variant: 'outline',
  },
]

/** Diambil verbatim dari halaman `/disclaimer`. */
export const disclaimerClauses = [
  {
    title: 'Sifat informasi',
    body: 'Seluruh materi di situs ini bersifat informatif dan tidak merupakan penawaran, ajakan, atau nasihat investasi. Keputusan finansial tetap menjadi tanggung jawab pengguna.',
  },
  {
    title: 'Hasil simulasi',
    body: 'Kalkulator angsuran, kelayakan, dan proyeksi tabungan memakai asumsi yang Anda masukkan sendiri. Angka yang muncul adalah estimasi dan bukan persetujuan kredit maupun jaminan imbal hasil.',
  },
  {
    title: 'Risiko produk',
    body: 'Produk investasi memiliki risiko fluktuasi nilai. Kinerja masa lalu tidak menjamin kinerja masa depan. Simpanan dijamin LPS sesuai ketentuan yang berlaku, produk investasi tidak.',
  },
  {
    title: 'Tautan pihak ketiga',
    body: 'Situs ini dapat memuat tautan ke layanan pihak ketiga. Kami tidak mengendalikan dan tidak bertanggung jawab atas isi maupun kebijakan privasi layanan tersebut.',
  },
  {
    title: 'Perubahan ketentuan',
    body: 'Ketentuan ini dapat diperbarui tanpa pemberitahuan terlebih dahulu. Versi terkini selalu tersedia di halaman ini.',
  },
]
