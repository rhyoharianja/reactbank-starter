'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '../../lib/utils'

/**
 * Thumbnail dengan tombol play yang membuka modal video — mereplikasi
 * `.video-popup` di template sumber. Memakai <dialog> agar fokus terkurung
 * dan tombol Esc bekerja tanpa kode tambahan.
 */
export function VideoPopup({
  title,
  caption,
  className,
}: {
  title: string
  caption?: string
  className?: string
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <>
      <div
        className={cn('group relative aspect-video w-full overflow-hidden rounded-2xl', className)}
        style={{
          background: 'linear-gradient(135deg, #114a43 0%, #1c6b60 55%, #d1de6f 100%)',
        }}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Putar video: ${title}`}
          className="text-title_black absolute top-1/2 left-1/2 z-2 flex size-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:scale-110 md:size-16"
        >
          <svg width="16" height="18" viewBox="0 0 13 15" className="fill-current" aria-hidden>
            <path d="M12.5 7.5L0.5 14.4282V0.571796L12.5 7.5Z" />
          </svg>
        </button>

        {caption ? (
          <span className="absolute bottom-4 left-5 z-2 max-w-[80%] text-base font-semibold text-white">
            {caption}
          </span>
        ) : null}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // Klik di area backdrop (di luar kartu) menutup modal.
          if (event.target === dialogRef.current) setOpen(false)
        }}
        className="bg-secondary/95 fixed inset-0 z-50 m-auto w-[min(56rem,92vw)] rounded-2xl p-0 backdrop:bg-black/70"
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Tutup video"
            className="text-paragraph_white hover:text-primary transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M6 6l12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <div className="mx-6 mb-6 flex aspect-video items-center justify-center rounded-xl bg-black/60">
          <p className="text-paragraph_white max-w-md px-6 text-center text-base">
            Pemutar video belum disambungkan. Pasang embed penyedia video Anda di sini.
          </p>
        </div>
      </dialog>
    </>
  )
}
