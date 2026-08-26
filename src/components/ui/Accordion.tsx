'use client'

import { useId, useState } from 'react'

import { cn } from '../../lib/utils'

export type AccordionItem = {
  title: string
  content: string
  /** Nomor urut opsional — dipakai varian `numbered`. */
  number?: string
}

/**
 * Accordion dengan dua varian dari template sumber:
 * - `faq`    : kartu ber-border, ikon bulat primary, chevron berputar.
 * - `numbered`: nomor besar di kiri, panel deskripsi meluncur (next-gen item).
 *
 * Satu panel terbuka pada satu waktu, sesuai perilaku aslinya.
 */
export function Accordion({
  items,
  variant = 'faq',
  defaultOpen = 0,
  tone = 'light',
  className,
}: {
  items: AccordionItem[]
  variant?: 'faq' | 'numbered'
  /** Indeks yang terbuka saat pertama render; `-1` berarti semua tertutup. */
  defaultOpen?: number
  tone?: 'light' | 'dark'
  className?: string
}) {
  const [open, setOpen] = useState(defaultOpen)
  const baseId = useId()
  const dark = tone === 'dark'

  return (
    <div className={cn('grid gap-4', variant === 'numbered' && 'gap-4 md:gap-6', className)}>
      {items.map((item, index) => {
        const isOpen = open === index
        const panelId = `${baseId}-panel-${index}`
        const buttonId = `${baseId}-button-${index}`

        return (
          <div
            key={item.title}
            className={cn(
              'overflow-hidden duration-300',
              variant === 'faq' &&
                cn(
                  'rounded-xl border p-4 sm:rounded-2xl sm:p-5',
                  dark ? 'border-white/10 bg-white/5' : 'border-border bg-white',
                  isOpen && 'border-primary',
                ),
              variant === 'numbered' &&
                cn('border-b pb-4 md:pb-6', dark ? 'border-white/10' : 'border-border'),
            )}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className={cn(
                  'flex w-full cursor-pointer items-center gap-3 text-left duration-300',
                  variant === 'faq' && 'text-base font-semibold sm:text-lg',
                  variant === 'numbered' && 'gap-4 md:gap-6 lg:gap-9',
                  dark ? 'text-white' : 'text-title_black',
                )}
              >
                {variant === 'faq' ? (
                  <span
                    className="bg-primary text-title_black flex size-10 shrink-0 items-center justify-center rounded-full"
                    aria-hidden
                  >
                    <QuestionIcon />
                  </span>
                ) : (
                  <span
                    className={cn(
                      'text-lg font-semibold duration-300',
                      isOpen
                        ? dark
                          ? 'text-primary'
                          : 'text-title_black'
                        : 'text-paragraph_white',
                    )}
                    aria-hidden
                  >
                    {item.number ?? String(index + 1).padStart(2, '0')}
                  </span>
                )}

                <span
                  className={cn(
                    'flex-1',
                    variant === 'numbered' && 'text-xl font-semibold md:text-2xl',
                  )}
                >
                  {item.title}
                </span>

                <span className={cn('shrink-0 duration-300', isOpen && 'rotate-180')} aria-hidden>
                  <ChevronDown />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className={cn(
                'text-base',
                variant === 'faq' ? 'pt-4 pl-13' : 'pt-3 md:pl-13',
                dark ? 'text-paragraph_white' : 'text-paragraph_black',
              )}
            >
              {item.content}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function ChevronDown() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="m19.5 8.25-7.5 7.5-7.5-7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function QuestionIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9.5 9a2.5 2.5 0 1 1 3.6 2.25c-.7.36-1.1.9-1.1 1.6v.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="17" r="1.1" fill="currentColor" />
    </svg>
  )
}
