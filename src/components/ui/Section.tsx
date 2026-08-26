import type { ElementType, ReactNode } from 'react'

import { cn } from '../../lib/utils'

type Tone = 'light' | 'dark'

type SectionProps = {
  children: ReactNode
  /** `dark` memakai background secondary + teks putih. */
  tone?: Tone
  /** Ritme padding vertikal dari design system. */
  spacing?: 'lg' | 'md' | 'lg-md' | 'md-lg' | 'none'
  id?: string
  className?: string
}

const spacingClass = {
  lg: 'section-spacing-lg',
  md: 'section-spacing-md',
  'lg-md': 'section-spacing-lg-md',
  'md-lg': 'section-spacing-md-lg',
  none: '',
}

export function Section({ children, tone = 'light', spacing = 'lg', id, className }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative z-1',
        spacingClass[spacing],
        tone === 'dark' && 'bg-secondary text-paragraph_white',
        className,
      )}
    >
      {children}
    </section>
  )
}

/** Label kecil di atas judul section — huruf kapital dengan titik primary. */
export function SectionLabel({
  children,
  tone = 'light',
  className,
}: {
  children: ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-[100px] border px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase',
        tone === 'dark'
          ? 'border-white/15 bg-white/10 text-paragraph_white'
          : 'border-border bg-white text-paragraph_black',
        className,
      )}
    >
      <span className="bg-primary size-1.5 rounded-full" aria-hidden />
      {children}
    </span>
  )
}

type SectionHeadingProps = {
  label?: string
  title: ReactNode
  description?: ReactNode
  tone?: Tone
  align?: 'left' | 'center'
  as?: ElementType
  className?: string
}

export function SectionHeading({
  label,
  title,
  description,
  tone = 'light',
  align = 'left',
  as: Heading = 'h2',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {label ? <SectionLabel tone={tone}>{label}</SectionLabel> : null}
      <Heading
        className={cn(
          'text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl',
          tone === 'dark' ? 'text-white' : 'text-title_black',
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            'max-w-2xl text-base sm:text-lg',
            tone === 'dark' ? 'text-paragraph_white' : 'text-paragraph_black',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
