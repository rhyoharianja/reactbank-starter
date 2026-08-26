'use client'

import { useMemo, useState } from 'react'

import type { Spacing } from '../../blocks/types'
import { Section, SectionHeading } from '../../components/ui/Section'
import { formatIDR, monthlyInstallment } from '../../lib/utils'

const tenors = [12, 24, 36, 48, 60]

/**
 * Section pembungkus: judul + panel kalkulator angsuran.
 *
 * Yang bisa diatur editor hanya teks dan nilai awal slider. Rumus angsurannya
 * tetap di kode: itu perhitungan, bukan konten, dan memindahkannya ke Payload
 * berarti menyimpan program di dalam dokumen.
 */

export type LoanCalculatorProps = {
  defaultAmount?: number
  defaultMonths?: number
  defaultRate?: number
  description?: string
  /** Anchor `id` supaya tautan "#kalkulator" tetap mendarat di section ini. */
  htmlId?: string
  label?: string
  spacing?: Spacing
  title?: string
}

export function LoanCalculator({
  defaultAmount,
  defaultMonths,
  defaultRate,
  description = 'Transparansi adalah fondasi kepercayaan. Hitung angsuran bulanan Anda sebelum mengajukan, tanpa perlu bicara dengan sales.',
  htmlId = 'kalkulator',
  label = 'Kalkulator angsuran',
  spacing = 'lg',
  title = 'Alat presisi untuk peta jalan finansial Anda',
}: LoanCalculatorProps = {}) {
  return (
    <Section tone="dark" spacing={spacing} id={htmlId}>
      <div className="container">
        <SectionHeading
          tone="dark"
          label={label}
          title={title}
          description={description}
          className="max-w-3xl"
        />
        <div className="mt-12">
          <LoanCalculatorPanel
            defaultAmount={defaultAmount}
            defaultMonths={defaultMonths}
            defaultRate={defaultRate}
          />
        </div>
      </div>
    </Section>
  )
}

export type LoanCalculatorPanelProps = {
  defaultAmount?: number
  defaultMonths?: number
  defaultRate?: number
}

/** Isi kalkulator saja — dipakai ulang di dalam tab kalkulator. */
export function LoanCalculatorPanel({
  defaultAmount = 250_000_000,
  defaultMonths = 36,
  defaultRate = 9.5,
}: LoanCalculatorPanelProps = {}) {
  const [amount, setAmount] = useState(defaultAmount)
  const [rate, setRate] = useState(defaultRate)
  const [months, setMonths] = useState(defaultMonths)

  const { installment, totalPayment, totalInterest, interestShare } = useMemo(() => {
    const installment = monthlyInstallment(amount, rate, months)
    const totalPayment = installment * months
    const totalInterest = totalPayment - amount
    return {
      installment,
      totalPayment,
      totalInterest,
      interestShare: (totalInterest / totalPayment) * 100,
    }
  }, [amount, rate, months])

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-8">
      <div className="glass-card p-6 sm:p-8 lg:p-9">
        <div className="flex flex-col gap-8">
          <Slider
            id="loan-amount"
            label="Jumlah pinjaman"
            min={10_000_000}
            max={2_000_000_000}
            step={10_000_000}
            value={amount}
            onChange={setAmount}
            display={formatIDR(amount)}
          />
          <Slider
            id="loan-rate"
            label="Suku bunga per tahun"
            min={4}
            max={24}
            step={0.25}
            value={rate}
            onChange={setRate}
            display={`${rate.toLocaleString('id-ID')}%`}
          />

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-1 text-base font-medium text-white sm:text-lg">
              Tenor (bulan)
            </legend>
            <div className="flex flex-wrap gap-2.5">
              {tenors.map((tenor) => {
                const active = tenor === months
                return (
                  <button
                    key={tenor}
                    type="button"
                    onClick={() => setMonths(tenor)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'bg-primary text-title_black rounded-[100px] px-5 py-2.5 text-base font-semibold'
                        : 'text-paragraph_white hover:border-primary rounded-[100px] border border-white/20 px-5 py-2.5 text-base font-medium transition-colors'
                    }
                  >
                    {tenor}
                  </button>
                )
              })}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="glass-card flex flex-col items-center justify-center gap-6 p-6 text-center sm:p-8">
        <Donut interestShare={interestShare} />
        <div>
          <span className="text-paragraph_white text-sm">Angsuran per bulan</span>
          <p className="text-primary text-3xl font-bold lg:text-4xl">{formatIDR(installment)}</p>
        </div>
        <dl className="grid w-full grid-cols-2 gap-4 border-t border-white/10 pt-5 text-left">
          <div>
            <dt className="text-paragraph_white text-sm">Total bunga</dt>
            <dd className="text-base font-semibold text-white">{formatIDR(totalInterest)}</dd>
          </div>
          <div>
            <dt className="text-paragraph_white text-sm">Total pembayaran</dt>
            <dd className="text-base font-semibold text-white">{formatIDR(totalPayment)}</dd>
          </div>
        </dl>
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
        <label htmlFor={id} className="text-base font-medium text-white sm:text-lg">
          {label}
        </label>
        <output htmlFor={id} className="text-primary text-base font-semibold">
          {display}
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

/** Donut pokok vs bunga — SVG murni, tanpa library chart. */
function Donut({ interestShare }: { interestShare: number }) {
  const radius = 56
  const circumference = 2 * Math.PI * radius
  const interestLength = (interestShare / 100) * circumference

  return (
    <figure className="flex flex-col items-center gap-3">
      <svg
        width="150"
        height="150"
        viewBox="0 0 150 150"
        role="img"
        aria-label={`Porsi bunga ${interestShare.toFixed(1)} persen dari total pembayaran`}
      >
        <circle cx="75" cy="75" r={radius} fill="none" stroke="#d1de6f" strokeWidth="16" />
        <circle
          cx="75"
          cy="75"
          r={radius}
          fill="none"
          stroke="#4878b5"
          strokeWidth="16"
          strokeDasharray={`${interestLength} ${circumference - interestLength}`}
          transform="rotate(-90 75 75)"
          strokeLinecap="butt"
        />
        <text x="75" y="70" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="700">
          {interestShare.toFixed(0)}%
        </text>
        <text x="75" y="90" textAnchor="middle" fill="#cccccc" fontSize="11">
          bunga
        </text>
      </svg>
      <figcaption className="text-paragraph_white flex gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="bg-primary size-2.5 rounded-full" aria-hidden />
          Pokok
        </span>
        <span className="flex items-center gap-2">
          <span className="bg-cool_blue size-2.5 rounded-full" aria-hidden />
          Bunga
        </span>
      </figcaption>
    </figure>
  )
}
