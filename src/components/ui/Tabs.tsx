'use client'

import { useId, useState, type ReactNode } from 'react'

import { cn } from '../../lib/utils'

export type Tab = {
  label: string
  content: ReactNode
}

/**
 * Tab dengan dua gaya nav dari template sumber:
 * - `pill` : nav berbentuk kapsul di dalam track ber-border (kalkulator).
 * - `card` : tombol kartu selebar grid, aktif berwarna secondary (dokumen).
 *
 * Navigasi keyboard panah kiri/kanan mengikuti pola tablist WAI-ARIA.
 */
export function Tabs({
  tabs,
  variant = 'pill',
  className,
  label,
}: {
  tabs: Tab[]
  variant?: 'pill' | 'card'
  className?: string
  label: string
}) {
  const [active, setActive] = useState(0)
  const baseId = useId()

  const move = (delta: number) => {
    setActive((current) => (current + delta + tabs.length) % tabs.length)
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            move(1)
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            move(-1)
          }
        }}
        className={cn(
          variant === 'pill' &&
            'border-border bg-background flex w-full flex-nowrap items-center gap-2.5 overflow-x-auto lg:rounded-[100px] lg:border lg:p-1',
          variant === 'card' && 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6',
        )}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`${baseId}-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`${baseId}-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            className={cn(variant === 'pill' ? 'tab-pill lg:flex-1' : 'tab-card')}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${baseId}-panel-${index}`}
          aria-labelledby={`${baseId}-tab-${index}`}
          hidden={active !== index}
          className="mt-8 md:mt-9"
        >
          {active === index ? tab.content : null}
        </div>
      ))}
    </div>
  )
}
