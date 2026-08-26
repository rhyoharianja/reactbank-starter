import Link from 'next/link'

import { site } from '../../lib/site'
import { cn } from '../../lib/utils'

/** Wordmark + monogram. Inline SVG supaya ikut warna teks induknya. */
export function Logo({
  tone = 'dark',
  className,
}: {
  /** `dark` = dipakai di atas background gelap (teks putih). */
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — beranda`}
      className={cn('inline-flex items-center gap-2.5', className)}
    >
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden>
        <rect width="36" height="36" rx="10" fill="#d1de6f" />
        <path
          d="M10 25.5V10.5h7.4c2.9 0 4.7 1.7 4.7 4.3 0 1.9-1 3.3-2.7 3.9l3.6 6.8h-3.6l-3.2-6.2h-2.9v6.2H10Zm3.3-8.8h3.7c1.3 0 2.1-.7 2.1-1.8s-.8-1.8-2.1-1.8h-3.7v3.6Z"
          fill="#114a43"
        />
        <circle cx="26" cy="25" r="2.5" fill="#114a43" />
      </svg>
      <span
        className={cn(
          'text-lg font-bold tracking-tight',
          tone === 'dark' ? 'text-white' : 'text-title_black',
        )}
      >
        {site.name}
      </span>
    </Link>
  )
}
