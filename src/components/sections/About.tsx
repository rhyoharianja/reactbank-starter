import type { SectionAction, Spacing } from '../../blocks/types'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Section, SectionHeading } from '../../components/ui/Section'

/**
 * Tentang perusahaan: judul di kiri, daftar pilar berupa kartu di kanan.
 *
 * Isinya berupa props dengan default dari nilai statis di bawah, supaya halaman
 * yang sudah memakai `<About />` tanpa argumen tidak berubah sementara editor
 * tetap bisa menimpanya lewat Payload.
 */

export type AboutPillar = {
  detail?: string
  title?: string
}

export type AboutProps = {
  actions?: SectionAction[]
  description?: string
  items?: AboutPillar[]
  label?: string
  spacing?: Spacing
  title?: string
}

export const DEFAULT_PILLARS: AboutPillar[] = [
  { detail: 'Dana nasabah dijamin LPS hingga Rp 2 miliar.', title: 'Terdaftar & diawasi OJK' },
  { detail: 'Rasio kecukupan modal 24,8% per Juni 2026.', title: 'Modal inti Rp 12,4 T' },
  { detail: 'Setengahnya engineer dan risk analyst in-house.', title: 'Tim 480 orang' },
]

export const DEFAULT_ACTIONS: SectionAction[] = [
  { href: '/about-us', label: 'Kenali Kami', variant: 'secondary' },
  { href: '/platform', label: 'Lihat Platform', variant: 'outline-dark' },
]

export function About({
  actions = DEFAULT_ACTIONS,
  description = 'Dibangun untuk generasi baru perdagangan global, platform kami menjembatani perbankan tradisional dengan aset digital — tanpa memaksa Anda memilih salah satu.',
  items = DEFAULT_PILLARS,
  label = 'Tentang perusahaan',
  spacing = 'lg-md',
  title = 'Layanan keuangan yang dirancang untuk cara kerja hari ini',
}: AboutProps = {}) {
  return (
    <Section spacing={spacing}>
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <SectionHeading label={label} title={title} description={description} />

          <div className="flex flex-col gap-5">
            {items?.map((pillar, i) => (
              <Card key={pillar.title ?? i} className="flex items-start gap-5 p-6! sm:p-7!">
                <span
                  className="bg-primary text-title_black inline-flex size-11 shrink-0 items-center justify-center rounded-full font-bold"
                  aria-hidden
                >
                  <CheckIcon />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{pillar.title}</h3>
                  <p className="text-paragraph_black mt-1 text-base">{pillar.detail}</p>
                </div>
              </Card>
            ))}

            {actions?.length ? (
              <div className="mt-2 flex flex-wrap gap-3">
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
        </div>
      </div>
    </Section>
  )
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="m5 13 4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
