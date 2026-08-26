/** Gabungkan className secara kondisional tanpa dependency tambahan. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

const currency = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

export function formatIDR(value: number): string {
  return currency.format(Math.round(value))
}

export function formatCompact(value: number): string {
  return new Intl.NumberFormat('id-ID', { notation: 'compact', maximumFractionDigits: 1 }).format(
    value,
  )
}

/**
 * Angsuran bulanan (anuitas). rateYearly dalam persen, tenor dalam bulan.
 */
export function monthlyInstallment(principal: number, rateYearly: number, months: number): number {
  const r = rateYearly / 100 / 12
  if (r === 0) return principal / months
  const factor = Math.pow(1 + r, months)
  return (principal * r * factor) / (factor - 1)
}

/** Nilai akhir investasi bulanan + modal awal. */
export function futureValue(
  initial: number,
  monthly: number,
  rateYearly: number,
  years: number,
): number {
  const r = rateYearly / 100 / 12
  const n = years * 12
  if (r === 0) return initial + monthly * n
  return initial * Math.pow(1 + r, n) + monthly * ((Math.pow(1 + r, n) - 1) / r)
}
