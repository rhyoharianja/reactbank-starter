'use client'

import { useState } from 'react'

import { Button } from '../../components/ui/Button'
import {
  Field,
  FieldRow,
  FormActions,
  Input,
  Select,
  Textarea,
  Toggle,
  UploadCard,
} from '../../components/ui/Form'
import type { Spacing } from '../../blocks/types'
import { Section, SectionHeading } from '../../components/ui/Section'
import { cn } from '../../lib/utils'

const steps = ['Data pemohon', 'Detail pinjaman', 'Dokumen', 'Konfirmasi']

const documents = [
  { id: 'ktp', label: 'KTP' },
  { id: 'npwp', label: 'NPWP' },
  { id: 'rekening', label: 'Rekening koran' },
  { id: 'penghasilan', label: 'Bukti penghasilan' },
]

/**
 * LOAN FORM: formulir pengajuan empat langkah dengan indikator progres,
 * kartu unggah dokumen, dan toggle persetujuan — mengikuti pola
 * `loan-apply-step` + `loan-verify-upload-card` di template sumber.
 */
export type LoanFormProps = {
  description?: string
  /** Anchor `id` supaya tautan "#formulir" tetap mendarat di section ini. */
  htmlId?: string
  label?: string
  spacing?: Spacing
  title?: string
}

export function LoanForm({
  description = 'Data yang sudah Anda isi tersimpan di peramban sampai formulir dikirim.',
  htmlId = 'formulir',
  label = 'Formulir pengajuan',
  spacing = 'lg',
  title = 'Empat langkah, bisa dilanjutkan kapan saja',
}: LoanFormProps = {}) {
  const [step, setStep] = useState(0)
  const [files, setFiles] = useState<Record<string, string>>({})

  const last = step === steps.length - 1

  return (
    <Section spacing={spacing} id={htmlId}>
      <div className="container">
        <SectionHeading
          label={label}
          title={title}
          description={description}
          className="max-w-3xl"
        />

        {/* Indikator langkah */}
        <ol className="mt-12 flex flex-wrap gap-x-4 gap-y-3">
          {steps.map((label, index) => {
            const done = index < step
            const current = index === step
            return (
              <li key={label} className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(index)}
                  aria-current={current ? 'step' : undefined}
                  className="flex items-center gap-2.5"
                >
                  <span
                    className={cn(
                      'inline-flex size-9 items-center justify-center rounded-full text-sm font-bold transition-colors duration-300',
                      current
                        ? 'bg-primary text-title_black'
                        : done
                          ? 'bg-secondary text-white'
                          : 'bg-border text-paragraph_black',
                    )}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={cn(
                      'text-base',
                      current ? 'text-title_black font-semibold' : 'text-paragraph_black',
                    )}
                  >
                    {label}
                  </span>
                </button>
                {index < steps.length - 1 ? (
                  <span className="bg-border hidden h-px w-8 sm:block" aria-hidden />
                ) : null}
              </li>
            )
          })}
        </ol>

        <form
          className="border-border mt-10 rounded-2xl border bg-white p-6 sm:p-8"
          onSubmit={(event) => event.preventDefault()}
        >
          {step === 0 ? (
            <FieldRow>
              <Field label="Nama lengkap" htmlFor="lf-name">
                <Input id="lf-name" name="name" autoComplete="name" required />
              </Field>
              <Field label="Email" htmlFor="lf-email">
                <Input id="lf-email" name="email" type="email" autoComplete="email" required />
              </Field>
              <Field label="Nomor telepon" htmlFor="lf-phone">
                <Input id="lf-phone" name="phone" type="tel" autoComplete="tel" required />
              </Field>
              <Field label="NIK" htmlFor="lf-nik">
                <Input id="lf-nik" name="nik" inputMode="numeric" maxLength={16} required />
              </Field>
            </FieldRow>
          ) : null}

          {step === 1 ? (
            <FieldRow>
              <Field label="Jenis pinjaman" htmlFor="lf-type">
                <Select id="lf-type" name="type" defaultValue="modal-kerja">
                  <option value="modal-kerja">Modal kerja</option>
                  <option value="investasi">Investasi usaha</option>
                  <option value="multiguna">Multiguna</option>
                  <option value="kpr">KPR</option>
                </Select>
              </Field>
              <Field label="Jumlah yang diajukan (Rp)" htmlFor="lf-amount">
                <Input
                  id="lf-amount"
                  name="amount"
                  type="number"
                  min={10_000_000}
                  step={10_000_000}
                  inputMode="numeric"
                  required
                />
              </Field>
              <Field label="Tenor (bulan)" htmlFor="lf-tenor">
                <Select id="lf-tenor" name="tenor" defaultValue="36">
                  {[12, 24, 36, 48, 60].map((month) => (
                    <option key={month} value={month}>
                      {month} bulan
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Penghasilan bersih bulanan (Rp)" htmlFor="lf-income">
                <Input
                  id="lf-income"
                  name="income"
                  type="number"
                  min={0}
                  step={500_000}
                  inputMode="numeric"
                  required
                />
              </Field>
              <Field
                label="Tujuan penggunaan dana"
                htmlFor="lf-purpose"
                hint="Semakin spesifik, semakin cepat penilaiannya."
                className="sm:col-span-2"
              >
                <Textarea id="lf-purpose" name="purpose" rows={4} />
              </Field>
            </FieldRow>
          ) : null}

          {step === 2 ? (
            <FieldRow>
              {documents.map((doc) => (
                <UploadCard
                  key={doc.id}
                  id={`lf-upload-${doc.id}`}
                  label={doc.label}
                  fileName={files[doc.id]}
                  onSelect={(name) => setFiles((current) => ({ ...current, [doc.id]: name }))}
                />
              ))}
            </FieldRow>
          ) : null}

          {step === 3 ? (
            <div className="flex flex-col gap-5">
              <p className="text-paragraph_black text-base">
                Periksa kembali data Anda sebelum mengirim. Setelah dikirim, perubahan hanya bisa
                dilakukan lewat tim verifikasi.
              </p>
              <Toggle
                id="lf-credit-check"
                name="creditCheck"
                label="Izinkan pemeriksaan data kredit"
              />
              <Toggle id="lf-terms" name="terms" label="Saya menyetujui syarat dan ketentuan" />
              <Toggle
                id="lf-updates"
                name="updates"
                label="Kirimi saya pembaruan status lewat email"
              />
            </div>
          ) : null}

          <FormActions className="mt-8">
            <Button
              type="button"
              variant="outline-dark"
              onClick={() => setStep((current) => Math.max(current - 1, 0))}
              disabled={step === 0}
              className={step === 0 ? 'pointer-events-none opacity-40' : undefined}
            >
              Kembali
            </Button>

            {last ? (
              <Button type="submit" variant="secondary">
                Kirim Pengajuan
              </Button>
            ) : (
              <Button
                type="button"
                variant="primary"
                onClick={() => setStep((current) => Math.min(current + 1, steps.length - 1))}
              >
                Lanjut
              </Button>
            )}
          </FormActions>
        </form>
      </div>
    </Section>
  )
}
