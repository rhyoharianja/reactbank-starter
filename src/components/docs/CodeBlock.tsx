'use client'

import { useState } from 'react'

import { cn } from '@/lib/utils'

/** Blok kode dengan tombol salin. Kode disimpan sebagai string biasa. */
export function CodeBlock({ code, className }: { code: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard bisa ditolak (mis. konteks non-HTTPS) — biarkan tanpa aksi.
    }
  }

  return (
    <div className={cn('bg-secondary relative overflow-hidden rounded-2xl', className)}>
      <button
        type="button"
        onClick={copy}
        className="text-paragraph_white hover:text-primary absolute top-3 right-3 z-1 inline-flex items-center gap-1.5 rounded-[100px] border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold transition-colors"
      >
        {copied ? 'Tersalin' : 'Salin'}
      </button>
      <pre className="overflow-x-auto p-5 pr-24">
        <code className="text-paragraph_white font-mono text-[13px] leading-relaxed whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  )
}
