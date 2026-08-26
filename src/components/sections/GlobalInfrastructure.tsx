import type { Spacing, Tone } from '../../blocks/types'
import { Section, SectionHeading } from '../../components/ui/Section'
import { locations } from '../../lib/content'
import { cn } from '../../lib/utils'

/**
 * GLOBAL INFRASTRUCTURE: daftar kantor/hub berdampingan dengan panel peta.
 * Peta digambar sebagai grid titik agar tidak butuh iframe pihak ketiga.
 */

export type InfrastructureLocation = {
  city?: string
  detail?: string
  /** Posisi penanda di panel peta, dalam persen. Kosong berarti tidak ditandai. */
  mapLeft?: string
  mapTop?: string
  role?: string
}

export type GlobalInfrastructureProps = {
  description?: string
  items?: InfrastructureLocation[]
  label?: string
  spacing?: Spacing
  title?: string
  tone?: Tone
}

/**
 * Posisi penanda bawaan.
 *
 * Dipakai hanya bila lokasi tidak membawa koordinatnya sendiri. Peta ini
 * dekoratif — penandanya menyiratkan sebaran, bukan letak geografis yang benar.
 */
export const DEFAULT_MARKERS = [
  { left: '62%', top: '58%' },
  { left: '66%', top: '64%' },
  { left: '58%', top: '52%' },
  { left: '48%', top: '46%' },
]

export function GlobalInfrastructure({
  description = 'Empat lokasi operasional dengan tim yang memahami regulasi di wilayahnya masing-masing.',
  items = locations,
  label = 'Infrastruktur global',
  spacing = 'lg',
  title = 'Jangkauan institusional, keahlian lokal',
  tone = 'dark',
}: GlobalInfrastructureProps = {}) {
  const dark = tone === 'dark'

  return (
    <Section tone={tone} spacing={spacing}>
      <div className="container">
        <SectionHeading
          tone={tone}
          label={label}
          title={title}
          description={description}
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          <ul className={cn('divide-y', dark ? 'divide-white/10' : 'divide-border')}>
            {items?.map((location, i) => (
              <li key={location.city ?? i} className="flex items-start justify-between gap-6 py-5">
                <div>
                  <h3
                    className={cn(
                      'text-lg font-semibold',
                      dark ? 'text-white' : 'text-title_black',
                    )}
                  >
                    {location.city}
                  </h3>
                  <p
                    className={cn(
                      'text-sm',
                      dark ? 'text-paragraph_white' : 'text-paragraph_black',
                    )}
                  >
                    {location.detail}
                  </p>
                </div>
                {location.role ? (
                  <span
                    className={cn(
                      'shrink-0 rounded-[100px] px-3 py-1 text-xs font-semibold',
                      dark ? 'bg-primary text-title_black' : 'bg-secondary text-white',
                    )}
                  >
                    {location.role}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>

          <MapPanel dark={dark} items={items ?? []} />
        </div>
      </div>
    </Section>
  )
}

/** Panel peta dekoratif: grid titik + penanda berdenyut di tiap lokasi. */
function MapPanel({ dark, items }: { dark: boolean; items: InfrastructureLocation[] }) {
  const markers = items.map((item, i) => ({
    left: item.mapLeft ?? DEFAULT_MARKERS[i % DEFAULT_MARKERS.length].left,
    top: item.mapTop ?? DEFAULT_MARKERS[i % DEFAULT_MARKERS.length].top,
  }))

  return (
    <div
      className={cn(
        'relative min-h-72 overflow-hidden rounded-2xl border',
        dark ? 'border-white/10 bg-white/5' : 'border-border bg-white',
      )}
      role="img"
      aria-label="Peta sebaran lokasi operasional"
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `radial-gradient(${dark ? '#ffffff33' : '#0d0d0d1a'} 1px, transparent 1px)`,
          backgroundSize: '18px 18px',
        }}
        aria-hidden
      />
      {markers.map((marker, index) => (
        <span
          key={index}
          className="bg-primary absolute size-3 rounded-full ring-4 ring-[color-mix(in_srgb,#d1de6f_35%,transparent)]"
          style={{ left: marker.left, top: marker.top }}
          aria-hidden
        />
      ))}
    </div>
  )
}
