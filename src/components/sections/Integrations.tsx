import type { Spacing, TextList, Tone } from '../../blocks/types'
import { toStringList } from '../../blocks/types'
import { Button } from '../../components/ui/Button'
import { Marquee } from '../../components/ui/Marquee'
import { Section, SectionHeading } from '../../components/ui/Section'
import { integrations } from '../../lib/site'

/** Dua baris marquee berisi nama integrasi, berlawanan arah. */

export type IntegrationsProps = {
  actionHref?: string
  actionLabel?: string
  description?: string
  /** Daftar nama integrasi. */
  items?: TextList
  label?: string
  spacing?: Spacing
  title?: string
  tone?: Tone
}

export function Integrations({
  actionHref = '/platform',
  actionLabel = 'Jelajahi Integrasi',
  description = 'Berhenti berpindah tab. Arsitektur open-API kami menyambungkan inti keuangan Anda dengan sistem akuntansi, ERP, dan kanal penjualan.',
  items = integrations,
  label = '200+ integrasi',
  spacing = 'lg',
  title = 'Terhubung dengan tools yang Anda pakai setiap hari',
  tone = 'dark',
}: IntegrationsProps = {}) {
  const names = toStringList(items)

  return (
    <Section tone={tone} spacing={spacing}>
      <div className="container">
        <SectionHeading
          align="center"
          tone={tone}
          label={label}
          title={title}
          description={description}
          className="mx-auto max-w-3xl"
        />
      </div>

      {names.length ? (
        <div className="mt-12 flex flex-col gap-3">
          <Marquee items={names} />
          {/* Baris kedua dibalik agar dua arah gerak terlihat berbeda. */}
          <Marquee items={[...names].reverse()} className="[&_ul]:[animation-duration:52s]" />
        </div>
      ) : null}

      {actionLabel ? (
        <div className="container mt-12 flex justify-center">
          <Button href={actionHref ?? '#'} variant="primary">
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </Section>
  )
}
