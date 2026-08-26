'use client'

import { useState, type ComponentProps, type ReactNode } from 'react'

import { cn } from '../../lib/utils'

/**
 * Satu modul untuk seluruh kontrol form: field, input, textarea, select,
 * checkbox, toggle, kata sandi, dan kartu unggah. Semuanya memakai `inputBase`
 * + `toneClass` yang sama, jadi form di background terang maupun gelap tetap
 * konsisten, dan pemanggil cuma perlu satu jalur impor.
 *
 * Ditandai 'use client' karena `PasswordField` dan `UploadCard` menyimpan state
 * sendiri. Sisanya tetap ter-render di server seperti biasa.
 */

export type Tone = 'light' | 'dark'

const inputBase =
  'w-full appearance-none rounded-[100px] border px-5 text-base outline-none transition-colors duration-300 h-12.5 md:h-14.5'

const toneClass: Record<Tone, string> = {
  light:
    'border-border bg-white text-title_black placeholder:text-paragraph_black/50 focus:border-secondary',
  dark: 'border-primary/60 bg-white/10 text-white backdrop-blur-[34px] placeholder:text-paragraph_white focus:border-primary',
}

const labelClass = (tone: Tone) =>
  cn('text-base font-medium', tone === 'dark' ? 'text-white' : 'text-title_black')

const hintClass = (tone: Tone) =>
  cn('text-sm', tone === 'dark' ? 'text-paragraph_white' : 'text-paragraph_black')

/* ------------------------------------------------------------------ Kontrol */

export function Input({
  tone = 'light',
  className,
  ...props
}: { tone?: Tone } & ComponentProps<'input'>) {
  return <input className={cn(inputBase, toneClass[tone], className)} {...props} />
}

export function Textarea({
  tone = 'light',
  className,
  ...props
}: { tone?: Tone } & ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(inputBase, toneClass[tone], 'h-auto min-h-36 rounded-2xl py-4', className)}
      {...props}
    />
  )
}

export function Select({
  tone = 'light',
  className,
  children,
  ...props
}: { tone?: Tone } & ComponentProps<'select'>) {
  return (
    <select className={cn(inputBase, toneClass[tone], className)} {...props}>
      {children}
    </select>
  )
}

/* -------------------------------------------------------------- Pembungkus */

/** Label + kontrol + keterangan bantu, dengan jarak vertikal yang seragam. */
export function Field({
  label,
  htmlFor,
  hint,
  tone = 'light',
  children,
  className,
}: {
  label: string
  htmlFor: string
  hint?: string
  tone?: Tone
  children: ReactNode
  className?: string
}) {
  const hintId = hint ? `${htmlFor}-hint` : undefined

  return (
    <div className={cn('flex flex-col gap-2.5', className)}>
      <label htmlFor={htmlFor} className={labelClass(tone)}>
        {label}
      </label>
      {children}
      {hint ? (
        <span id={hintId} className={hintClass(tone)}>
          {hint}
        </span>
      ) : null}
    </div>
  )
}

/** Grid dua kolom untuk memasangkan field yang berhubungan. */
export function FieldRow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('grid gap-6 sm:grid-cols-2', className)}>{children}</div>
}

/** Baris tombol aksi di kaki formulir. */
export function FormActions({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'border-border flex flex-wrap items-center justify-between gap-4 border-t pt-6',
        className,
      )}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------- Pilihan boolean */

/** Checkbox persetujuan dengan label multi-baris. */
export function Checkbox({
  id,
  label,
  tone = 'light',
  className,
  ...props
}: { id: string; label: ReactNode; tone?: Tone } & Omit<ComponentProps<'input'>, 'type' | 'id'>) {
  return (
    <div className={cn('flex items-start gap-3', className)}>
      <input
        type="checkbox"
        id={id}
        className="accent-secondary mt-1 size-4 shrink-0 cursor-pointer"
        {...props}
      />
      <label htmlFor={id} className={cn('cursor-pointer text-base', hintClass(tone))}>
        {label}
      </label>
    </div>
  )
}

/**
 * Toggle switch 40×22 px dengan knob yang bergeser 18 px — ukuran dan warna
 * persis seperti `.toggle-switch` di template sumber.
 */
export function Toggle({
  id,
  label,
  className,
  ...props
}: { id: string; label: string } & Omit<ComponentProps<'input'>, 'type' | 'id'>) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <span className="toggle-switch">
        <input type="checkbox" id={id} {...props} />
        <span className="toggle-slider" aria-hidden />
      </span>
      <label htmlFor={id} className="text-title_black cursor-pointer text-sm select-none">
        {label}
      </label>
    </div>
  )
}

/* ------------------------------------------------------------ Kata sandi */

/** Input kata sandi dengan tombol mata untuk menampilkan/menyembunyikan isinya. */
export function PasswordField({
  id,
  name = 'password',
  label,
  hint,
  tone = 'light',
  autoComplete = 'current-password',
  minLength,
  required,
}: {
  id: string
  name?: string
  label: string
  hint?: string
  tone?: Tone
  autoComplete?: string
  minLength?: number
  required?: boolean
}) {
  const [visible, setVisible] = useState(false)

  return (
    <Field label={label} htmlFor={id} hint={hint} tone={tone}>
      <div className="relative">
        <Input
          id={id}
          name={name}
          tone={tone}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          minLength={minLength}
          required={required}
          className="pr-14"
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-pressed={visible}
          aria-label={visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
          className={cn(
            'absolute top-1/2 right-4 -translate-y-1/2 transition-colors',
            tone === 'dark'
              ? 'text-paragraph_white hover:text-white'
              : 'text-paragraph_black hover:text-title_black',
          )}
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
    </Field>
  )
}

function EyeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12S18 18.5 12 18.5 2.5 12 2.5 12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 3l18 18M10.6 10.7a2 2 0 0 0 2.8 2.8M6.5 6.6C4.3 8 2.5 12 2.5 12S6 18.5 12 18.5c1.5 0 2.8-.4 3.9-1M18 15.2c1.9-1.5 3.5-3.2 3.5-3.2S18 5.5 12 5.5c-.5 0-1 0-1.5.1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* ------------------------------------------------------------------ Unggah */

/**
 * Kartu unggah dokumen bergaris putus-putus; berubah jadi aksen primary
 * setelah berkas dipilih dan menampilkan namanya.
 */
export function UploadCard({
  id,
  label,
  fileName,
  accept = '.pdf,.jpg,.jpeg,.png',
  hint = 'PDF atau JPG, maksimal 5 MB',
  onSelect,
}: {
  id: string
  label: string
  fileName?: string
  accept?: string
  hint?: string
  onSelect: (name: string) => void
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-dashed p-6 text-center transition-colors duration-300',
        fileName
          ? 'border-primary bg-primary/5'
          : 'border-border bg-background hover:border-primary',
      )}
    >
      <label htmlFor={id} className="flex cursor-pointer flex-col items-center gap-2">
        <span
          className="bg-primary text-title_black inline-flex size-10 items-center justify-center rounded-full"
          aria-hidden
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 16V4m0 0L7 9m5-5 5 5M4 17v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="text-title_black text-base font-semibold">{label}</span>
        <span className="text-paragraph_black text-sm">{fileName ?? hint}</span>
      </label>
      <input
        id={id}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0]
          if (file) onSelect(file.name)
        }}
      />
    </div>
  )
}
