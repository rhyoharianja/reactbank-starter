import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <section className="bg-secondary relative z-1 overflow-hidden py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 -z-1"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 20%, rgba(209,222,111,0.18) 0%, transparent 70%)',
        }}
        aria-hidden
      />
      <div className="container flex flex-col items-center gap-6 text-center">
        <span className="text-primary text-7xl font-bold lg:text-9xl">404</span>
        <h1 className="max-w-2xl text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Halaman yang Anda cari tidak ada di sini
        </h1>
        <p className="text-paragraph_white max-w-xl text-base sm:text-lg">
          Tautannya mungkin sudah berubah atau salah ketik. Coba mulai dari beranda atau hubungi tim
          kami.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary">
            Kembali ke Beranda
          </Button>
          <Button href="/contact" variant="outline-white">
            Hubungi Kami
          </Button>
        </div>
      </div>
    </section>
  )
}
