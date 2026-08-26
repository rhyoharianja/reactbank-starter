import type { Spacing } from '../../blocks/types'
import { Card } from '../../components/ui/Card'
import { Section, SectionHeading } from '../../components/ui/Section'
import { testimonials } from '../../lib/site'

/** Kutipan nasabah dalam kartu. Isi datang dari props; default dari `lib/site`. */

export type TestimonialItem = {
  name?: string
  quote?: string
  role?: string
}

export type TestimonialsProps = {
  description?: string
  items?: TestimonialItem[]
  label?: string
  spacing?: Spacing
  title?: string
}

/** Inisial dari nama, maksimal dua huruf — dipakai sebagai avatar teks. */
const initialsOf = (name: string): string =>
  name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)

export function Testimonials({
  description = 'Kami memberi modal, keamanan, dan pendampingan strategis yang dibutuhkan pelaku usaha untuk tumbuh.',
  items = testimonials,
  label = 'Kisah nasabah',
  spacing = 'lg',
  title = 'Dipercaya oleh generasi baru pendiri bisnis',
}: TestimonialsProps = {}) {
  if (!items?.length) {
    // Section kosong ber-padding terbaca sebagai bug tata letak oleh editor.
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

        <ul className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.name ?? i}>
              <Card className="flex h-full flex-col gap-6">
                <Quote />
                <blockquote className="text-title_black text-lg leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <div className="border-border mt-auto flex items-center gap-3 border-t pt-5">
                  <span
                    className="bg-secondary text-primary inline-flex size-11 items-center justify-center rounded-full text-base font-bold"
                    aria-hidden
                  >
                    {initialsOf(item.name ?? '')}
                  </span>
                  <div>
                    <p className="text-title_black text-base font-semibold">{item.name}</p>
                    <p className="text-paragraph_black text-sm">{item.role}</p>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Quote() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9.5 5C6.5 6.5 5 9 5 12v7h6v-7H8c0-2 .5-3.5 2.5-4.5L9.5 5Zm9 0C15.5 6.5 14 9 14 12v7h6v-7h-3c0-2 .5-3.5 2.5-4.5L18.5 5Z"
        fill="#d1de6f"
      />
    </svg>
  )
}
