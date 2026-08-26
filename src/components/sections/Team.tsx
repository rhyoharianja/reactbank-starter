import type { Spacing } from '../../blocks/types'
import { Section, SectionHeading } from '../../components/ui/Section'
import { team } from '../../lib/content'

/** Kartu tim dengan avatar inisial di atas blok gradient. */

export type TeamMember = {
  focus?: string
  name?: string
  role?: string
}

export type TeamProps = {
  description?: string
  items?: TeamMember[]
  label?: string
  spacing?: Spacing
  title?: string
}

const initialsOf = (name: string): string =>
  name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)

export function Team({
  description = 'Tim inti kami datang dari perbankan, risiko kredit, dan rekayasa perangkat lunak.',
  items = team,
  label = 'Panduan ahli',
  spacing = 'lg',
  title = 'Orang-orang di balik keputusan finansial Anda',
}: TeamProps = {}) {
  if (!items?.length) {
    return null
  }

  return (
    <Section spacing={spacing}>
      <div className="container">
        <SectionHeading
          align="center"
          label={label}
          title={title}
          description={description}
          className="mx-auto max-w-3xl"
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {items.map((member, i) => (
            <li key={member.name ?? i}>
              <article className="border-border hover:border-primary group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-colors duration-300">
                <div
                  className="flex h-48 items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #114a43 0%, #1c6b60 60%, #d1de6f 100%)',
                  }}
                >
                  <span
                    className="text-title_black flex size-20 items-center justify-center rounded-full bg-white/90 text-2xl font-bold transition-transform duration-300 group-hover:scale-105"
                    aria-hidden
                  >
                    {initialsOf(member.name ?? '')}
                  </span>
                </div>
                <div className="flex flex-col gap-1 p-6">
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  <p className="text-secondary text-base font-medium">{member.role}</p>
                  <p className="text-paragraph_black text-sm">{member.focus}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
