import type { Spacing } from '../../blocks/types'
import { Section, SectionHeading } from '../../components/ui/Section'
import { securityProtocols, techStack } from '../../lib/content'

/** SECURITY PROTOCOLS: kartu kaca bernomor di atas background secondary. */

export type SecurityProtocolItem = {
  detail?: string
  title?: string
}

export type SecurityProtocolsProps = {
  description?: string
  items?: SecurityProtocolItem[]
  label?: string
  spacing?: Spacing
  title?: string
}

export function SecurityProtocols({
  description = 'Bukan daftar janji — tiap kontrol punya jejak audit yang bisa diminta nasabah enterprise.',
  items = securityProtocols,
  label = 'Protokol keamanan',
  spacing = 'lg',
  title = 'Protokol yang bisa Anda periksa sendiri',
}: SecurityProtocolsProps = {}) {
  return (
    <Section tone="dark" spacing={spacing}>
      <div className="container">
        <SectionHeading
          tone="dark"
          label={label}
          title={title}
          description={description}
          className="max-w-3xl"
        />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {items?.map((protocol, index) => (
            <li key={protocol.title ?? index}>
              <div className="glass-card hover:border-primary/40 flex h-full flex-col gap-4 p-6 transition-colors duration-300">
                <span className="text-primary text-2xl font-bold" aria-hidden>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-semibold text-white">{protocol.title}</h3>
                <p className="text-paragraph_white text-base">{protocol.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/** ENGINEERED FOR EXCELLENCE: daftar teknologi inti beserta perannya. */

export type TechStackItem = {
  name?: string
  role?: string
}

export type TechStackProps = {
  description?: string
  items?: TechStackItem[]
  label?: string
  spacing?: Spacing
  title?: string
}

export function TechStack({
  description = 'Kami memilih perkakas yang bisa dioperasikan tim kecil tanpa kejutan saat trafik naik.',
  items = techStack,
  label = 'Direkayasa untuk keandalan',
  spacing = 'md-lg',
  title = 'Teknologi yang kami pakai, dan alasannya',
}: TechStackProps = {}) {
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

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items?.map((tech, i) => (
            <li key={tech.name ?? i}>
              <div className="border-border hover:border-primary flex items-center gap-4 rounded-2xl border bg-white p-5 transition-colors duration-300">
                <span
                  className="bg-secondary text-primary inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold"
                  aria-hidden
                >
                  {(tech.name ?? '').slice(0, 2)}
                </span>
                <div>
                  <p className="text-title_black text-base font-semibold">{tech.name}</p>
                  <p className="text-paragraph_black text-sm">{tech.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
