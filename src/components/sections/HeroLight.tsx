import type { SectionAction, TextList } from '../../blocks/types'
import { toStringList } from '../../blocks/types'
import { Button } from '../../components/ui/Button'
import { Counter } from '../../components/ui/Counter'
import { Marquee } from '../../components/ui/Marquee'
import { SectionLabel } from '../../components/ui/Section'
import { integrations } from '../../lib/site'

/**
 * Hero varian terang (home-v2 di template sumber): latar krem, judul besar
 * di tengah, statistik animasi, lalu marquee logo mitra.
 */

export type HeroLightStat = {
  /** Jumlah angka di belakang koma pada animasi hitung. */
  decimals?: number
  label?: string
  suffix?: string
  value?: number
}

export type HeroLightProps = {
  actions?: SectionAction[]
  description?: string
  label?: string
  marqueeItems?: TextList
  showMarquee?: boolean
  stats?: HeroLightStat[]
  title?: string
}

export const DEFAULT_ACTIONS: SectionAction[] = [
  { href: '/apply-loan', label: 'Buka Rekening', variant: 'secondary' },
  { href: '/financial-tools', label: 'Coba Kalkulator', variant: 'outline-dark' },
]

export const DEFAULT_STATS: HeroLightStat[] = [
  { decimals: 1, label: 'Pengguna aktif', suffix: ' jt', value: 4.2 },
  { decimals: 2, label: 'Ketersediaan sistem', suffix: '%', value: 99.99 },
  { label: 'Mitra institusi', suffix: '+', value: 128 },
]

export function HeroLight({
  actions = DEFAULT_ACTIONS,
  description = 'Rekening, kredit, dan investasi dalam satu tempat — dengan biaya yang ditampilkan sebelum Anda menekan konfirmasi.',
  label = 'Perbankan tanpa batas',
  marqueeItems = integrations,
  showMarquee = true,
  stats = DEFAULT_STATS,
  title = 'Memberdayakan masa depan finansial Anda',
}: HeroLightProps = {}) {
  const marquee = toStringList(marqueeItems)

  return (
    <section className="relative z-1 overflow-hidden bg-[#f8f5f2] py-14 md:py-20 lg:py-24 xl:py-27">
      <div
        className="pointer-events-none absolute inset-0 -z-1"
        style={{
          background:
            'radial-gradient(45% 45% at 82% 12%, rgba(209,222,111,0.45) 0%, transparent 70%), radial-gradient(40% 40% at 8% 88%, rgba(17,74,67,0.12) 0%, transparent 70%)',
        }}
        aria-hidden
      />

      <div className="container">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          {label ? <SectionLabel>{label}</SectionLabel> : null}
          <h1 className="text-title_black text-[40px] leading-tight font-bold sm:text-5xl lg:text-6xl xl:text-7xl">
            {title}
          </h1>
          <p className="text-paragraph_black max-w-2xl text-base sm:text-lg">{description}</p>
          {actions?.length ? (
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              {actions.map((action, i) => (
                <Button
                  key={action.label ?? i}
                  href={action.href ?? '#'}
                  variant={action.variant ?? 'secondary'}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          ) : null}
        </div>

        {stats?.length ? (
          <dl className="border-border mt-14 grid gap-8 border-t pt-10 sm:grid-cols-3">
            {stats.map((stat, i) => (
              <div key={stat.label ?? i} className="flex flex-col items-center gap-1 text-center">
                <dd className="text-title_black text-4xl font-bold lg:text-5xl">
                  <Counter
                    value={stat.value ?? 0}
                    decimals={stat.decimals ?? 0}
                    suffix={stat.suffix ?? ''}
                  />
                </dd>
                <dt className="text-paragraph_black text-base">{stat.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}
      </div>

      {showMarquee && marquee.length ? (
        <div className="mt-14">
          <Marquee items={marquee} tone="light" />
        </div>
      ) : null}
    </section>
  )
}
