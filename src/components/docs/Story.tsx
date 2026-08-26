import type { ReactNode } from 'react'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { cn } from '@/lib/utils'

/**
 * Satu "story": judul, penjelasan singkat, kanvas pratinjau, lalu kodenya.
 * Kanvas bisa terang atau gelap karena banyak komponen punya dua rona.
 */
export function Story({
  title,
  description,
  tone = 'light',
  code,
  children,
  contained = true,
  className,
}: {
  title: string
  description?: string
  tone?: 'light' | 'dark'
  code?: string
  children: ReactNode
  /** `false` bila komponen butuh lebar penuh (mis. marquee). */
  contained?: boolean
  className?: string
}) {
  return (
    <section className={cn('flex flex-col gap-4', className)}>
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-semibold">{title}</h3>
        {description ? <p className="text-paragraph_black text-base">{description}</p> : null}
      </div>

      <div
        className={cn(
          'overflow-hidden rounded-2xl border',
          tone === 'dark' ? 'bg-secondary border-white/10' : 'border-border bg-white',
          contained && 'p-6 sm:p-8',
        )}
      >
        {children}
      </div>

      {code ? <CodeBlock code={code} /> : null}
    </section>
  )
}

/** Judul kelompok story di dalam satu halaman komponen. */
export function StoryGroup({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="flex flex-col gap-8">
      <div className="border-border flex flex-col gap-2 border-b pb-5">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        {description ? <p className="text-paragraph_black text-base">{description}</p> : null}
      </div>
      <div className="flex flex-col gap-12">{children}</div>
    </section>
  )
}

/** Baris pratinjau: item dijejer dan otomatis turun baris. */
export function Row({
  children,
  align = 'center',
  className,
}: {
  children: ReactNode
  align?: 'center' | 'start' | 'end'
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-wrap gap-4',
        align === 'center' && 'items-center',
        align === 'start' && 'items-start',
        align === 'end' && 'items-end',
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Tabel properti komponen. */
export function PropsTable({
  rows,
}: {
  rows: { name: string; type: string; def?: string; note: string }[]
}) {
  return (
    <div className="overflow-x-auto">
      <table className="transaction-table">
        <caption className="sr-only">Daftar properti komponen</caption>
        <thead>
          <tr>
            <th scope="col">Properti</th>
            <th scope="col">Tipe</th>
            <th scope="col">Bawaan</th>
            <th scope="col">Keterangan</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td className="font-mono text-sm font-semibold whitespace-nowrap">{row.name}</td>
              <td className="font-mono text-sm">{row.type}</td>
              <td className="font-mono text-sm whitespace-nowrap">{row.def ?? '—'}</td>
              <td>{row.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
