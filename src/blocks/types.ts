import type { ButtonVariant } from '../components/ui/Button'

/**
 * Tipe yang dipakai bersama oleh section-section yang bisa dipasang sebagai
 * block Payload.
 *
 * Semua properti opsional dan bertipe longgar. Nilainya datang dari dokumen
 * Payload, bukan dari kode: editor bisa mengosongkan field mana pun, dan blok
 * lama tetap tersimpan dengan bentuk lamanya setelah definisi block berubah.
 * Tipe yang ketat di sini hanya akan berbohong tentang apa yang benar-benar
 * sampai ke komponen saat runtime.
 */

/** Ritme padding vertikal `<Section>`. */
export type Spacing = 'lg' | 'lg-md' | 'md' | 'md-lg' | 'none'

/** Latar terang atau gelap. */
export type Tone = 'dark' | 'light'

/** Satu tombol aksi di dalam section. */
export type SectionAction = {
  href?: string
  label?: string
  variant?: ButtonVariant
}

/** Bagian judul yang muncul di hampir semua section. */
export type HeadingProps = {
  description?: string
  label?: string
  title?: string
}

/**
 * Daftar teks yang boleh datang dalam dua bentuk.
 *
 * `null` ikut diterima: Payload menuliskannya untuk teks yang dikosongkan, dan
 * tipe yang hanya mengenal `undefined` berbohong tentang apa yang sampai ke
 * komponen saat runtime.
 *
 * Payload tidak bisa menyimpan array string polos — array-nya selalu berisi
 * baris objek. Jadi data statis frontend mengirim `['Xero', 'SAP']` sementara
 * dokumen Payload mengirim `[{ value: 'Xero' }, { value: 'SAP' }]`, dan
 * komponen yang sama harus melayani keduanya.
 */
export type TextList = (null | string | undefined | { value?: null | string })[]

/** Ratakan `TextList` menjadi array string, membuang yang kosong. */
export const toStringList = (value: TextList | null | undefined): string[] => {
  if (!Array.isArray(value)) {
    return []
  }
  return value
    .map((item) => (typeof item === 'string' ? item : (item?.value ?? '')))
    .filter((item): item is string => typeof item === 'string' && item.length > 0)
}
