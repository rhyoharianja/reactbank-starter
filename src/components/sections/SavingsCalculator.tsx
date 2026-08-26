'use client'

import { useMemo, useState } from 'react'

import type { Spacing } from '../../blocks/types'
import { Section, SectionHeading } from '../../components/ui/Section'
import { formatIDR, futureValue } from '../../lib/utils'

/** Section pembungkus: judul + panel proyeksi tabungan. */

export type SavingsCalculatorProps = {
  defaultInitial?: number
  defaultMonthly?: number
  defaultRate?: number
  defaultYears?: number
  description?: string
  /** Anchor `id` supaya tautan "#proyeksi" tetap mendarat di section ini. */
  htmlId?: string
  label?: string
  spacing?: Spacing
  title?: string
}

export function SavingsCalculator({
  defaultInitial,
  defaultMonthly,
  defaultRate,
  defaultYears,
  description = 'Ubah asumsinya dan grafik ikut berubah seketika. Semua perhitungan berjalan di peramban Anda.',
  htmlId = 'proyeksi',
  label = 'Proyeksi tabungan',
  spacing = 'lg',
  title = 'Lihat jalur menuju target finansial Anda',
}: SavingsCalculatorProps = {}) {
  return (
    <Section spacing={spacing} id={htmlId}>
      <div className="container">
        <SectionHeading
          label={label}
          title={title}
          description={description}
          className="max-w-3xl"
        />
        <div className="mt-12">
          <SavingsCalculatorPanel
            defaultInitial={defaultInitial}
            defaultMonthly={defaultMonthly}
            defaultRate={defaultRate}
            defaultYears={defaultYears}
          />
        </div>
      </div>
    </Section>
  )
}

export type SavingsCalculatorPanelProps = {
  defaultInitial?: number
  defaultMonthly?: number
  defaultRate?: number
  defaultYears?: number
}

/** Isi kalkulator saja — dipakai ulang di dalam tab kalkulator. */
export function SavingsCalculatorPanel({
  defaultInitial = 10_000_000,
  defaultMonthly = 3_000_000,
  defaultRate = 8,
  defaultYears = 10,
}: SavingsCalculatorPanelProps = {}) {
  const [initial, setInitial] = useState(defaultInitial)
  const [monthly, setMonthly] = useState(defaultMonthly)
  const [rate, setRate] = useState(defaultRate)
  const [years, setYears] = useState(defaultYears)

  const series = useMemo(
    () =>
      Array.from({ length: years }, (_, index) => {
        const year = index + 1
        return { year, value: futureValue(initial, monthly, rate, year) }
      }),
    [initial, monthly, rate, years],
  )

  const final = series.at(-1)?.value ?? initial
  const invested = initial + monthly * years * 12
  const max = final || 1

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-8">
      <div className="border-border rounded-2xl border bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-7">
          <Slider
            id="sv-initial"
            label="Modal awal"
            min={0}
            max={500_000_000}
            step={5_000_000}
            value={initial}
            onChange={setInitial}
            display={formatIDR(initial)}
          />
          <Slider
            id="sv-monthly"
            label="Setoran bulanan"
            min={500_000}
            max={50_000_000}
            step={500_000}
            value={monthly}
            onChange={setMonthly}
            display={formatIDR(monthly)}
          />
          <Slider
            id="sv-rate"
            label="Imbal hasil per tahun"
            min={2}
            max={18}
            step={0.5}
            value={rate}
            onChange={setRate}
            display={`${rate.toLocaleString('id-ID')}%`}
          />
          <Slider
            id="sv-years"
            label="Jangka waktu"
            min={1}
            max={30}
            step={1}
            value={years}
            onChange={setYears}
            display={`${years} tahun`}
          />
        </div>
      </div>

      <div className="border-border flex flex-col gap-6 rounded-2xl border bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-paragraph_black text-sm">Nilai akhir tahun ke-{years}</span>
            <p className="text-secondary text-3xl font-bold lg:text-4xl">{formatIDR(final)}</p>
          </div>
          <dl className="flex gap-8">
            <div>
              <dt className="text-paragraph_black text-sm">Total setoran</dt>
              <dd className="text-base font-semibold">{formatIDR(invested)}</dd>
            </div>
            <div>
              <dt className="text-paragraph_black text-sm">Imbal hasil</dt>
              <dd className="text-base font-semibold">{formatIDR(final - invested)}</dd>
            </div>
          </dl>
        </div>

        <div
          className="flex h-56 items-end gap-1.5 sm:h-64"
          role="img"
          aria-label={`Grafik proyeksi selama ${years} tahun, nilai akhir ${formatIDR(final)}`}
        >
          {series.map((point) => (
            <div key={point.year} className="group flex h-full flex-1 items-end">
              <div
                className="bg-primary group-hover:bg-secondary w-full rounded-t-md transition-colors duration-300"
                style={{ height: `${Math.max((point.value / max) * 100, 3)}%` }}
                title={`Tahun ${point.year}: ${formatIDR(point.value)}`}
              />
            </div>
          ))}
        </div>
        <div className="text-paragraph_black flex justify-between text-sm">
          <span>Tahun 1</span>
          <span>Tahun {years}</span>
        </div>
      </div>
    </div>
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
  display,
}: {
  id: string
  label: string
  min: number
  max: number
  step: number
  value: number
  onChange: (value: number) => void
  display: string
}) {
  const progress = ((value - min) / (max - min)) * 100

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-title_black text-base font-medium">
          {label}
        </label>
        <output htmlFor={id} className="text-secondary text-base font-semibold">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="range-slider [&]:bg-[linear-gradient(to_right,var(--color-secondary)_0%,var(--color-secondary)_var(--slider-progress),var(--color-border)_var(--slider-progress),var(--color-border)_100%)]"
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
