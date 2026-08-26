'use client'

import { useState } from 'react'

import { Button } from '../../components/ui/Button'
import { Field, Input, Select } from '../../components/ui/Form'
import type { Spacing } from '../../blocks/types'
import { Section, SectionHeading } from '../../components/ui/Section'
import { formatIDR } from '../../lib/utils'

type Result = {
  eligible: boolean
  limit: number
  ratio: number
  reasons: string[]
}

/**
 * Simulasi kelayakan sederhana: plafon dibatasi kemampuan bayar 35% dari
 * penghasilan bersih setelah cicilan berjalan. Semuanya dihitung di klien.
 */
function evaluate(income: number, existing: number, employment: string, tenor: number): Result {
  const disposable = income - existing
  const capacity = disposable * 0.35
  const reasons: string[] = []

  const employmentFactor = employment === 'tetap' ? 1 : employment === 'kontrak' ? 0.8 : 0.65
  const limit = Math.max(capacity * tenor * employmentFactor, 0)
  const ratio = income > 0 ? (existing / income) * 100 : 100

  if (income < 5_000_000) reasons.push('Penghasilan minimum untuk produk ini adalah Rp 5 juta.')
  if (ratio > 40) reasons.push('Cicilan berjalan sudah melebihi 40% penghasilan Anda.')
  if (capacity <= 0) reasons.push('Tidak ada sisa kemampuan bayar setelah cicilan berjalan.')

  return { eligible: reasons.length === 0, limit, ratio, reasons }
}

/**
 * Yang bisa diatur editor hanya teks pengantarnya. Ambang kelayakan tetap di
 * kode: itu aturan kredit, dan menaruhnya di CMS berarti siapa pun yang bisa
 * menyunting halaman juga bisa mengubah siapa yang dinyatakan layak.
 */
export type EligibilityFormProps = {
  description?: string
  label?: string
  spacing?: Spacing
  title?: string
}

export function EligibilityForm({
  description = 'Isi angka apa adanya. Estimasi hanya berguna kalau datanya jujur.',
  label = 'Data Anda',
  spacing = 'lg',
  title = 'Empat pertanyaan, hasil langsung',
}: EligibilityFormProps = {}) {
  const [income, setIncome] = useState('12000000')
  const [existing, setExisting] = useState('2000000')
  const [employment, setEmployment] = useState('tetap')
  const [tenor, setTenor] = useState('36')
  const [result, setResult] = useState<Result | null>(null)

  return (
    <Section spacing={spacing}>
      <div className="container grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading label={label} title={title} description={description} />

          <form
            className="mt-10 flex flex-col gap-6"
            onSubmit={(event) => {
              event.preventDefault()
              setResult(
                evaluate(Number(income) || 0, Number(existing) || 0, employment, Number(tenor)),
              )
            }}
          >
            <Field label="Penghasilan bersih bulanan (Rp)" htmlFor="income">
              <Input
                id="income"
                name="income"
                type="number"
                min={0}
                step={500_000}
                inputMode="numeric"
                value={income}
                onChange={(event) => setIncome(event.target.value)}
                required
              />
            </Field>

            <Field
              label="Total cicilan berjalan per bulan (Rp)"
              htmlFor="existing"
              hint="Termasuk KPR, kendaraan, dan kartu kredit."
            >
              <Input
                id="existing"
                name="existing"
                type="number"
                min={0}
                step={100_000}
                inputMode="numeric"
                value={existing}
                onChange={(event) => setExisting(event.target.value)}
              />
            </Field>

            <Field label="Status pekerjaan" htmlFor="employment">
              <Select
                id="employment"
                name="employment"
                value={employment}
                onChange={(event) => setEmployment(event.target.value)}
              >
                <option value="tetap">Karyawan tetap</option>
                <option value="kontrak">Karyawan kontrak</option>
                <option value="wirausaha">Wirausaha / freelance</option>
              </Select>
            </Field>

            <Field label="Tenor yang diinginkan (bulan)" htmlFor="tenor">
              <Select
                id="tenor"
                name="tenor"
                value={tenor}
                onChange={(event) => setTenor(event.target.value)}
              >
                {[12, 24, 36, 48, 60].map((month) => (
                  <option key={month} value={month}>
                    {month} bulan
                  </option>
                ))}
              </Select>
            </Field>

            <Button type="submit" variant="secondary" className="self-start">
              Cek Kelayakan
            </Button>
          </form>
        </div>

        <div className="lg:pt-10">
          <div className="border-border rounded-2xl border bg-white p-6 sm:p-8" aria-live="polite">
            {result === null ? (
              <p className="text-paragraph_black text-base">
                Hasil simulasi akan muncul di sini setelah Anda menekan{' '}
                <strong className="text-title_black">Cek Kelayakan</strong>.
              </p>
            ) : (
              <div className="flex flex-col gap-6">
                <span
                  className={
                    result.eligible
                      ? 'bg-primary text-title_black self-start rounded-[100px] px-4 py-2 text-sm font-semibold'
                      : 'bg-secondary self-start rounded-[100px] px-4 py-2 text-sm font-semibold text-white'
                  }
                >
                  {result.eligible ? 'Indikasi memenuhi syarat' : 'Belum memenuhi syarat'}
                </span>

                <div>
                  <span className="text-paragraph_black text-sm">Estimasi plafon</span>
                  <p className="text-secondary text-3xl font-bold lg:text-4xl">
                    {formatIDR(result.limit)}
                  </p>
                </div>

                <div>
                  <div className="text-paragraph_black flex justify-between text-sm">
                    <span>Rasio cicilan terhadap penghasilan</span>
                    <span className="text-title_black font-semibold">
                      {result.ratio.toFixed(1)}%
                    </span>
                  </div>
                  <div className="bg-border mt-2 h-2 w-full overflow-hidden rounded-[100px]">
                    <div
                      className={result.ratio > 40 ? 'bg-wine_berry h-full' : 'bg-primary h-full'}
                      style={{ width: `${Math.min(result.ratio, 100)}%` }}
                    />
                  </div>
                </div>

                {result.reasons.length > 0 ? (
                  <ul className="border-border flex flex-col gap-2 border-t pt-5">
                    {result.reasons.map((reason) => (
                      <li key={reason} className="text-paragraph_black text-base">
                        &bull; {reason}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Button href="/apply-loan" variant="primary" className="self-start">
                    Lanjut Ajukan
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  )
}
