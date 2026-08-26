'use client'

import { useMemo, useState } from 'react'

import type { Tone } from '../../blocks/types'
import { Field, Input, Select } from '../../components/ui/Form'
import { fxRates } from '../../lib/content'
import { cn, formatIDR } from '../../lib/utils'

/**
 * FOREIGN EXCHANGE RATES: konverter mata uang + tabel kurs indikatif.
 * Perhitungan lewat IDR sebagai mata uang perantara.
 */

export type FxRate = {
  change?: number
  code?: string
  name?: string
  rate?: number
}

export type FxRatesProps = {
  defaultAmount?: string
  defaultFrom?: string
  defaultTo?: string
  disclaimer?: string
  rates?: FxRate[]
  resultLabel?: string
  tone?: Tone
}

export function FxRates({
  defaultAmount = '1000',
  defaultFrom = 'USD',
  defaultTo = 'IDR',
  disclaimer = 'Kurs bersifat indikatif dan bukan kurs transaksi final.',
  rates = fxRates,
  resultLabel = 'Perkiraan hasil konversi',
  tone = 'dark',
}: FxRatesProps = {}) {
  const [amount, setAmount] = useState(defaultAmount)
  const [from, setFrom] = useState(defaultFrom)
  const [to, setTo] = useState(defaultTo)

  const rateOf = (code: string) =>
    code === 'IDR' ? 1 : (rates.find((rate) => rate.code === code)?.rate ?? 1)

  const converted = useMemo(() => {
    const value = Number(amount) || 0
    return (value * rateOf(from)) / rateOf(to)
  }, [amount, from, to])

  const dark = tone === 'dark'
  const codes = ['IDR', ...rates.map((rate) => rate.code ?? '').filter(Boolean)]

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-8">
      <div
        className={cn(
          'rounded-2xl p-6 sm:p-8',
          dark ? 'glass-card' : 'border-border border bg-white',
        )}
      >
        <div className="flex flex-col gap-5">
          <Field label="Jumlah" htmlFor="fx-amount" tone={tone}>
            <Input
              id="fx-amount"
              type="number"
              min={1}
              step={1}
              inputMode="decimal"
              tone={tone}
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Dari" htmlFor="fx-from" tone={tone}>
              <Select
                id="fx-from"
                tone={tone}
                value={from}
                onChange={(event) => setFrom(event.target.value)}
              >
                {codes.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Ke" htmlFor="fx-to" tone={tone}>
              <Select
                id="fx-to"
                tone={tone}
                value={to}
                onChange={(event) => setTo(event.target.value)}
              >
                {codes.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <div className={cn('border-t pt-5', dark ? 'border-white/10' : 'border-border')}>
            <span className={cn('text-sm', dark ? 'text-paragraph_white' : 'text-paragraph_black')}>
              {resultLabel}
            </span>
            <p
              className={cn(
                'text-3xl font-bold lg:text-4xl',
                dark ? 'text-primary' : 'text-secondary',
              )}
            >
              {to === 'IDR'
                ? formatIDR(converted)
                : `${converted.toLocaleString('id-ID', { maximumFractionDigits: 2 })} ${to}`}
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="transaction-table">
          <caption className="sr-only">Kurs indikatif terhadap rupiah</caption>
          <thead>
            <tr>
              <th scope="col">Mata uang</th>
              <th scope="col">Kode</th>
              <th scope="col">Kurs (IDR)</th>
              <th scope="col">24 jam</th>
            </tr>
          </thead>
          <tbody>
            {rates.map((rate, i) => {
              const change = rate.change ?? 0
              return (
                <tr key={rate.code ?? i}>
                  <td>{rate.name}</td>
                  <td className="font-semibold">{rate.code}</td>
                  <td className="whitespace-nowrap">{(rate.rate ?? 0).toLocaleString('id-ID')}</td>
                  <td
                    className={cn(
                      'font-semibold whitespace-nowrap',
                      change >= 0 ? 'text-navy_green' : 'text-wine_berry',
                    )}
                  >
                    {change >= 0 ? '+' : ''}
                    {change.toLocaleString('id-ID', { minimumFractionDigits: 2 })}%
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className={cn('mt-3 text-sm', dark ? 'text-paragraph_white' : 'text-paragraph_black')}>
          {disclaimer}
        </p>
      </div>
    </div>
  )
}
