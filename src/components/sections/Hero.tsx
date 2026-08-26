'use client'

import { useMemo, useState } from 'react'

import type { SectionAction } from '../../blocks/types'
import { Button } from '../../components/ui/Button'
import { Stat } from '../../components/ui/Card'
import { Input } from '../../components/ui/Form'
import { SectionLabel } from '../../components/ui/Section'
import { heroStats } from '../../lib/site'
import { formatIDR, futureValue } from '../../lib/utils'

/**
 * Hero homepage: copy di kiri, kalkulator pertumbuhan tabungan di kartu kaca
 * sebelah kanan. Slider-nya interaktif supaya design system-nya terlihat hidup.
 *
 * Teks dan angka awal kalkulator bisa diatur lewat props; rumusnya tidak.
 * Menyimpan rumus di CMS berarti menyimpan program, bukan konten.
 */

export type HeroStat = {
  label?: string
  suffix?: string
  value?: number
}

export type HeroProps = {
  action?: SectionAction
  /** Nilai awal tiga slider kalkulator. */
  defaultMonthly?: number
  defaultRate?: number
  defaultYears?: number
  description?: string
  emailPlaceholder?: string
  label?: string
  resultLabel?: string
  showCalculator?: boolean
  stats?: HeroStat[]
  submitLabel?: string
  title?: string
  calculatorTitle?: string
}

export const DEFAULT_ACTION: SectionAction = {
  href: '/financial-tools',
  label: 'Detail simulasi',
  variant: 'outline-white',
}

export function Hero({
  action = DEFAULT_ACTION,
  calculatorTitle = 'Seberapa cepat uang Anda tumbuh?',
  defaultMonthly = 2_500_000,
  defaultRate = 7,
  defaultYears = 8,
  description = 'Kami membantu individu dan bisnis menumbuhkan aset, menekan risiko, dan mengambil keputusan lebih cepat. Mesin analitik kami membaca profil Anda secara real-time untuk membuka penawaran yang benar-benar relevan.',
  emailPlaceholder = 'Masukkan email Anda',
  label = 'Perbankan digital generasi baru',
  resultLabel = 'Estimasi nilai akhir',
  showCalculator = true,
  stats = heroStats,
  submitLabel = 'Mulai Sekarang',
  title = 'Kendalikan masa depan finansial Anda',
}: HeroProps = {}) {
  const [monthly, setMonthly] = useState(defaultMonthly)
  const [years, setYears] = useState(defaultYears)
  const [rate, setRate] = useState(defaultRate)

  const result = useMemo(() => futureValue(0, monthly, rate, years), [monthly, rate, years])
  const deposited = monthly * years * 12

  return (
    <section className="bg-secondary relative z-1 overflow-hidden py-14 md:py-20 lg:py-24 xl:py-28.5">
      <Backdrop />

      <div className="container">
        <div className="flex flex-col items-center justify-between gap-12 md:flex-row md:gap-10">
          <div className="fade-up w-full md:max-w-137.5">
            {label ? <SectionLabel tone="dark">{label}</SectionLabel> : null}

            <h1 className="mt-5 text-[40px] leading-tight font-bold text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              {title}
            </h1>

            <p className="text-paragraph_white mt-4 text-base sm:text-lg">{description}</p>

            <form
              className="relative mt-8 w-full max-w-92.5 md:mt-12"
              aria-label="Mulai buka rekening"
            >
              <label htmlFor="hero-email" className="sr-only">
                Alamat email
              </label>
              <Input
                id="hero-email"
                name="email"
                type="email"
                tone="dark"
                autoComplete="email"
                placeholder={emailPlaceholder}
                className="pr-40"
              />
              <button
                type="submit"
                className="button-base button-primary absolute! top-1.25 right-1.25 h-10 md:h-12"
              >
                {submitLabel}
              </button>
            </form>

            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6 md:mt-14">
              {stats?.map((stat, i) => (
                <div key={stat.label ?? i}>
                  <Stat
                    value={`${(stat.value ?? 0).toLocaleString('id-ID')}${stat.suffix ?? ''}`}
                    label={stat.label ?? ''}
                  />
                </div>
              ))}
            </dl>
          </div>

          {showCalculator ? (
            <div className="w-full md:max-w-129.25">
              <div className="glass-card fade-up px-4 pt-6 pb-6 sm:p-8 lg:p-9">
                <h2 className="text-2xl leading-none font-bold text-white md:text-3xl lg:text-4xl">
                  {calculatorTitle}
                </h2>

                <div className="mt-8 flex flex-col gap-6 lg:mt-10 lg:gap-8">
                  <Slider
                    id="hero-monthly"
                    label="Setoran per bulan"
                    min={500_000}
                    max={25_000_000}
                    step={500_000}
                    value={monthly}
                    onChange={setMonthly}
                    format={formatIDR}
                  />
                  <Slider
                    id="hero-years"
                    label="Jangka waktu"
                    min={1}
                    max={25}
                    step={1}
                    value={years}
                    onChange={setYears}
                    format={(value) => `${value} tahun`}
                  />
                  <Slider
                    id="hero-rate"
                    label="Perkiraan imbal hasil per tahun"
                    min={2}
                    max={15}
                    step={0.5}
                    value={rate}
                    onChange={setRate}
                    format={(value) => `${value.toLocaleString('id-ID')}%`}
                  />
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <span className="text-paragraph_white text-sm">{resultLabel}</span>
                    <p className="text-primary text-3xl font-bold lg:text-4xl">
                      {formatIDR(result)}
                    </p>
                    <span className="text-paragraph_white mt-1 block text-sm">
                      Total setoran {formatIDR(deposited)} &middot; imbal hasil{' '}
                      {formatIDR(result - deposited)}
                    </span>
                  </div>
                  {action?.label ? (
                    <Button
                      href={action.href ?? '/financial-tools'}
                      variant={action.variant ?? 'outline-white'}
                    >
                      {action.label}
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function Slider({
  id,
  label,
  min,
  max,
  step,
  value,
  onChange,
  format,
}: {
  id: string
  label: string
  min: number
  max: number
  step: number
  value: number
  onChange: (value: number) => void
  format: (value: number) => string
}) {
  const progress = ((value - min) / (max - min)) * 100

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-base font-medium text-white sm:text-lg">
          {label}
        </label>
        <output htmlFor={id} className="text-primary text-base font-semibold">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="range-slider"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ '--slider-progress': `${progress}%` } as React.CSSProperties}
      />
    </div>
  )
}

/** Ornamen background: gradient radial + bintang berputar. */
function Backdrop() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 -z-1"
        style={{
          background:
            'radial-gradient(60% 60% at 85% 15%, rgba(209,222,111,0.18) 0%, transparent 70%), radial-gradient(50% 50% at 10% 90%, rgba(72,120,181,0.22) 0%, transparent 70%)',
        }}
        aria-hidden
      />
      <svg
        className="rotate-slow pointer-events-none absolute top-[6%] left-[8%] -z-1 opacity-70"
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
      >
        <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4L12 0z" fill="#d1de6f" />
      </svg>
      <svg
        className="rotate-slow pointer-events-none absolute top-[70%] right-[6%] -z-1 opacity-50"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
      >
        <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4L12 0z" fill="#d1de6f" />
      </svg>
    </>
  )
}
