import type { ReactNode } from 'react'

import { cn } from '../../lib/utils'

type CardProps = {
  children: ReactNode
  /** `glass` untuk dipakai di atas background secondary. */
  variant?: 'solid' | 'glass' | 'outline'
  className?: string
}

export function Card({ children, variant = 'solid', className }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl p-6 transition-colors duration-300 sm:p-8',
        variant === 'solid' && 'border-border hover:border-primary border bg-white',
        variant === 'outline' && 'border-border hover:border-primary border bg-transparent',
        variant === 'glass' && 'glass-card hover:border-primary/40',
        className,
      )}
    >
      {children}
    </div>
  )
}

const accentClass = {
  primary: 'bg-primary text-title_black',
  secondary: 'bg-secondary text-white',
  cool_blue: 'bg-cool_blue text-white',
  navy_green: 'bg-navy_green text-white',
  wine_berry: 'bg-wine_berry text-white',
  marine: 'bg-marine text-white',
} as const

export type Accent = keyof typeof accentClass

type FeatureCardProps = {
  title: string
  description: string
  accent?: Accent
  icon?: ReactNode
  variant?: 'solid' | 'glass' | 'outline'
  className?: string
}

/** Kartu fitur/layanan: ikon berbentuk kotak berwarna + judul + deskripsi. */
export function FeatureCard({
  title,
  description,
  accent = 'primary',
  icon,
  variant = 'solid',
  className,
}: FeatureCardProps) {
  const dark = variant === 'glass'

  return (
    <Card variant={variant} className={cn('group flex h-full flex-col gap-5', className)}>
      <span
        className={cn(
          'inline-flex size-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold transition-transform duration-300 group-hover:-translate-y-1',
          accentClass[accent],
        )}
        aria-hidden
      >
        {icon ?? title.charAt(0)}
      </span>
      <div className="flex flex-col gap-2">
        <h3 className={cn('text-xl font-semibold', dark && 'text-white')}>{title}</h3>
        <p className={cn('text-base', dark ? 'text-paragraph_white' : 'text-paragraph_black')}>
          {description}
        </p>
      </div>
    </Card>
  )
}

/** Angka besar + label, dipakai di hero dan section trust indicator. */
export function Stat({
  value,
  label,
  tone = 'dark',
  className,
}: {
  value: ReactNode
  label: string
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <span
        className={cn(
          'text-3xl font-bold sm:text-4xl lg:text-5xl',
          tone === 'dark' ? 'text-primary' : 'text-title_black',
        )}
      >
        {value}
      </span>
      <span
        className={cn(
          'text-sm sm:text-base',
          tone === 'dark' ? 'text-paragraph_white' : 'text-paragraph_black',
        )}
      >
        {label}
      </span>
    </div>
  )
}
