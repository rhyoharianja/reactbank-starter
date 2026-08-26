/**
 * Penyandian baris block untuk URL pratinjau.
 *
 * Dipakai DUA sisi: CMS menyandikan, halaman pratinjau frontend membaca. Karena
 * keduanya deploy terpisah, formatnya harus disepakati di satu tempat dan tidak
 * boleh berubah sepihak — berkas ini adalah kesepakatan itu.
 *
 * Dipadatkan lebih dulu, bukan base64 mentah: baris block memuat teks panjang
 * yang sangat berulang, dan tanpa pemadatan blok terbesar menembus batas header
 * yang wajar. Dengan pemadatan ia menjadi sekitar 1,2 kB.
 */

/** Batas aman panjang query. Jauh di bawah batas header Node (16 kB). */
export const MAX_ENCODED_LENGTH = 8000

const toBase64Url = (bytes: Uint8Array): string => {
  let binary = ''
  for (const byte of bytes) {
    binary += String.fromCharCode(byte)
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

const fromBase64Url = (value: string): Uint8Array => {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/')
  const binary = atob(padded + '='.repeat((4 - (padded.length % 4)) % 4))
  return Uint8Array.from(binary, (char) => char.charCodeAt(0))
}

const collect = async (stream: ReadableStream<Uint8Array>): Promise<Uint8Array> => {
  const chunks: Uint8Array[] = []
  const reader = stream.getReader()
  for (;;) {
    const { done, value } = await reader.read()
    if (done) {
      break
    }
    chunks.push(value)
  }
  const total = chunks.reduce((sum, chunk) => sum + chunk.length, 0)
  const out = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    out.set(chunk, offset)
    offset += chunk.length
  }
  return out
}

/**
 * Baris block → string aman-URL.
 *
 * Memakai `CompressionStream`, yang ada di peramban modern maupun Node 18+ —
 * jadi satu implementasi melayani CMS (browser) dan uji (Node).
 */
export const encodeBlockRow = async (row: unknown): Promise<string> => {
  const json = new TextEncoder().encode(JSON.stringify(row))
  const stream = new Blob([json as BlobPart]).stream().pipeThrough(new CompressionStream('deflate'))
  return toBase64Url(await collect(stream))
}

/** Kebalikannya. Mengembalikan `null` bila tidak bisa dibaca, bukan melempar. */
export const decodeBlockRow = async (encoded: string | undefined): Promise<null | unknown> => {
  if (!encoded) {
    return null
  }
  try {
    const bytes = fromBase64Url(encoded)
    const stream = new Blob([bytes as BlobPart])
      .stream()
      .pipeThrough(new DecompressionStream('deflate'))
    return JSON.parse(new TextDecoder().decode(await collect(stream))) as unknown
  } catch {
    return null
  }
}
