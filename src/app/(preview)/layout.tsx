import type { ReactNode } from 'react'

import '../globals.css'

/**
 * Layout untuk pratinjau blok tunggal.
 *
 * Sengaja TANPA header dan footer: yang diminta canvas penyunting adalah satu
 * blok, dan mengirim navigasi situs bersamanya berarti setiap blok di canvas
 * tampil dengan menu di atasnya.
 *
 * Ini ROOT LAYOUT KEDUA, berdampingan dengan `(site)`. Route group memang satu-
 * satunya cara sebuah segmen keluar dari layout situs — selama `app/layout.tsx`
 * masih ada, apa pun yang ditulis di sini hanya bersarang di dalamnya, dan
 * setiap pratinjau blok terkirim lengkap dengan header, footer, dan payload RSC
 * seluruh situs: 116 kB untuk satu blok.
 */
export default function PreviewLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
