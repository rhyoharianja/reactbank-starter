'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

import { cn } from '../../lib/utils'

/**
 * Slider horizontal berbasis scroll-snap — menggantikan Swiper di template
 * sumber tanpa menambah dependency. Punya panah, titik indikator, dan
 * autoplay opsional yang berhenti saat pointer masuk.
 */
export function Carousel({
  children,
  itemClassName,
  tone = 'light',
  autoplay = false,
  interval = 5000,
  label,
  className,
}: {
  children: ReactNode[]
  /** Lebar tiap slide, mis. `basis-full md:basis-1/2 lg:basis-1/3`. */
  itemClassName?: string
  tone?: 'light' | 'dark'
  autoplay?: boolean
  interval?: number
  label: string
  className?: string
}) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = children.length

  const scrollTo = useCallback((target: number) => {
    const track = trackRef.current
    if (!track) return
    const slide = track.children[target] as HTMLElement | undefined
    if (!slide) return
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: 'smooth' })
  }, [])

  const go = useCallback(
    (target: number) => {
      const next = (target + count) % count
      setIndex(next)
      scrollTo(next)
    },
    [count, scrollTo],
  )

  // Sinkronkan titik indikator saat pengguna menggeser manual.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let timer: number
    const onScroll = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const slides = Array.from(track.children) as HTMLElement[]
        const closest = slides.reduce(
          (best, slide, i) =>
            Math.abs(slide.offsetLeft - track.offsetLeft - track.scrollLeft) < best.distance
              ? { distance: Math.abs(slide.offsetLeft - track.offsetLeft - track.scrollLeft), i }
              : best,
          { distance: Infinity, i: 0 },
        )
        setIndex(closest.i)
      }, 120)
    }

    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      track.removeEventListener('scroll', onScroll)
      window.clearTimeout(timer)
    }
  }, [])

  // Autoplay tidak dijalankan bila pengguna meminta gerak minimal — CSS saja
  // tidak cukup karena perpindahannya dipicu JavaScript.
  useEffect(() => {
    if (!autoplay || paused || count < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => go(index + 1), interval)
    return () => window.clearInterval(timer)
  }, [autoplay, paused, count, go, index, interval])

  return (
    <div
      className={cn('relative', className)}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ul
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children.map((child, i) => (
          <li
            key={i}
            aria-label={`${i + 1} dari ${count}`}
            className={cn('shrink-0 snap-start', itemClassName ?? 'basis-full')}
          >
            {child}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex gap-2" role="tablist" aria-label={`Indikator ${label}`}>
          {children.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Ke slide ${i + 1}`}
              onClick={() => go(i)}
              className={cn(
                'h-1.5 rounded-[100px] transition-all duration-300',
                i === index
                  ? 'bg-primary w-8'
                  : tone === 'dark'
                    ? 'w-4 bg-white/25'
                    : 'bg-border w-4',
              )}
            />
          ))}
        </div>

        <div className="flex gap-2.5">
          <ArrowButton direction="prev" tone={tone} onClick={() => go(index - 1)} />
          <ArrowButton direction="next" tone={tone} onClick={() => go(index + 1)} />
        </div>
      </div>
    </div>
  )
}

function ArrowButton({
  direction,
  tone,
  onClick,
}: {
  direction: 'prev' | 'next'
  tone: 'light' | 'dark'
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Slide sebelumnya' : 'Slide berikutnya'}
      className={cn(
        'hover:bg-primary hover:text-title_black hover:border-primary inline-flex size-11 items-center justify-center rounded-full border transition-colors duration-300',
        tone === 'dark' ? 'border-white/20 text-white' : 'border-border text-title_black',
      )}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d={direction === 'prev' ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
