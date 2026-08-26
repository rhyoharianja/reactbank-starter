import path from 'node:path'

import type { NextConfig } from 'next'

/**
 * Origin panel admin CMS. Ia memanggil frontend ini dari browser untuk dua hal:
 * mengambil tag stylesheet (canvas Puck) dan menampilkannya di iframe (Live
 * Preview). Keduanya lintas origin, jadi butuh izin eksplisit di bawah.
 */
const CMS_ORIGIN = process.env.NEXT_PUBLIC_CMS_URL ?? 'http://localhost:3001'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Folder induk punya pnpm-lock.yaml milik workspace Payload. Tanpa ini Next
  // menebak root-nya ke sana dan memperingatkan soal lockfile ganda.
  outputFileTracingRoot: path.resolve(import.meta.dirname),
  images: {
    // Semua visual di project ini digambar dengan CSS/SVG, jadi belum ada remote host.
    remotePatterns: [],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          /*
           * Canvas Puck mengambil halaman ini lewat `fetch(..., { credentials:
           * 'include' })` untuk membaca tag <link> stylesheet-nya, lalu
           * menyuntikkannya ke iframe canvas yang kosong. Tanpa dua header ini
           * canvas tampil sebagai teks tanpa gaya.
           *
           * Origin ditulis SPESIFIK, bukan `*`: spesifikasi CORS menolak `*`
           * pada permintaan yang membawa credential, dan permintaan itu membawa.
           */
          { key: 'Access-Control-Allow-Origin', value: CMS_ORIGIN },
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
          /*
           * Live Preview menampilkan halaman ini di dalam iframe milik admin.
           * Next tidak memasang X-Frame-Options sendiri, tapi menyatakan
           * frame-ancestors secara eksplisit mencegah proxy atau host di depan
           * aplikasi ini memblokirnya diam-diam.
           */
          {
            key: 'Content-Security-Policy',
            value: `frame-ancestors 'self' ${CMS_ORIGIN}`,
          },
        ],
      },
    ]
  },
}

export default nextConfig
