import type { Spacing, Tone } from '../../blocks/types'
import { Button, type ButtonVariant } from '../../components/ui/Button'
import { Section, SectionHeading } from '../../components/ui/Section'
import { benefits } from '../../lib/site'

/**
 * Section gelap: daftar keunggulan + kartu debit sebagai visual.
 *
 * Seluruh isinya berupa props dengan default dari `lib/site`. Dua alasan:
 * halaman frontend yang sudah ada tetap merender `<Benefits />` tanpa argumen,
 * dan canvas Puck mengirim nilai field sebagai props — komponen yang sama
 * melayani keduanya, jadi apa yang terlihat di editor memang yang tayang.
 */

export type BenefitItem = {
  description?: string
  title?: string
}

export type BenefitsAction = {
  href?: string
  label?: string
  variant?: ButtonVariant
}

export type BenefitsProps = {
  actions?: BenefitsAction[]
  description?: string
  items?: BenefitItem[]
  label?: string
  /** Sembunyikan visual kartu bila section dipakai sebagai daftar polos. */
  showCard?: boolean
  spacing?: Spacing
  title?: string
  tone?: Tone
}

export const DEFAULT_ACTIONS: BenefitsAction[] = [
  { href: '/services', label: 'Lihat Semua Produk', variant: 'primary' },
  { href: '/security', label: 'Standar Keamanan', variant: 'outline-white' },
]

export function Benefits({
  actions = DEFAULT_ACTIONS,
  description = 'Buka rekening multi-currency instan. Tukar IDR, USD, EUR, dan SGD dalam hitungan detik dengan standar keamanan tertinggi.',
  items = benefits,
  label = 'Keunggulan eksklusif',
  showCard = true,
  spacing = 'lg',
  title = 'Satu kartu untuk semua perjalanan global Anda',
  tone = 'dark',
}: BenefitsProps = {}) {
  const dark = tone === 'dark'

  return (
    <Section tone={tone} spacing={spacing}>
      <div className="container">
        <div
          className={
            showCard
              ? 'grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20'
              : 'grid gap-12 lg:gap-20'
          }
        >
          <div>
            <SectionHeading tone={tone} label={label} title={title} description={description} />

            {items?.length ? (
              <ul className="mt-10 flex flex-col gap-6">
                {items.map((benefit, i) => (
                  <li key={benefit.title ?? i} className="flex items-start gap-4">
                    <span
                      className="bg-primary text-title_black mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full"
                      aria-hidden
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="m5 13 4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <div>
                      <h3
                        className={
                          dark
                            ? 'text-lg font-semibold text-white'
                            : 'text-title_black text-lg font-semibold'
                        }
                      >
                        {benefit.title}
                      </h3>
                      <p
                        className={
                          dark
                            ? 'text-paragraph_white mt-1 text-base'
                            : 'text-paragraph_black mt-1 text-base'
                        }
                      >
                        {benefit.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}

            {actions?.length ? (
              <div className="mt-10 flex flex-wrap gap-3">
                {actions.map((action, i) => (
                  <Button
                    href={action.href ?? '#'}
                    key={action.label ?? i}
                    variant={action.variant ?? 'primary'}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            ) : null}
          </div>

          {showCard ? <DebitCard /> : null}
        </div>
      </div>
    </Section>
  )
}

/** Visual kartu debit — murni CSS, tidak butuh aset gambar. */
function DebitCard() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        className="glass-card absolute -top-6 left-6 h-56 w-full rotate-[-8deg] sm:h-64"
        aria-hidden
      />
      <div
        className="relative flex h-56 w-full flex-col justify-between rounded-2xl p-6 sm:h-64 sm:p-8"
        style={{
          background: 'linear-gradient(135deg, #d1de6f 0%, #b6c95a 45%, #114a43 100%)',
          boxShadow: '0 30px 60px -20px rgba(0,0,0,0.55)',
        }}
      >
        <div className="flex items-start justify-between">
          <span className="text-title_black text-lg font-bold">ReactBank</span>
          <span className="text-title_black/70 text-sm font-semibold tracking-widest uppercase">
            Platinum
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="bg-title_black/20 h-8 w-11 rounded-md" aria-hidden />
          <span className="text-title_black text-lg font-semibold tracking-[0.2em]">
            5412 7512 3412 3456
          </span>
        </div>

        <div className="flex items-end justify-between">
          <div className="text-title_black/80 text-xs uppercase">
            <span className="block">Pemegang kartu</span>
            <span className="text-title_black text-base font-semibold normal-case">
              Ayu Prameswari
            </span>
          </div>
          <span className="text-title_black/80 text-sm font-semibold">08/31</span>
        </div>
      </div>
    </div>
  )
}
