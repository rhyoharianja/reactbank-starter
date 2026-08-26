import type { Spacing, Tone } from '../../blocks/types'
import { Carousel } from '../../components/ui/Carousel'
import { Section, SectionHeading } from '../../components/ui/Section'
import { testimonials } from '../../lib/site'

/**
 * CLIENT SUCCESS STORIES versi slider: kartu horizontal dengan panel foto di
 * satu sisi — struktur `client-review-card` di template sumber.
 */

export type ClientReviewItem = {
  name?: string
  quote?: string
  role?: string
}

export type ClientReviewsProps = {
  description?: string
  items?: ClientReviewItem[]
  label?: string
  spacing?: Spacing
  title?: string
  tone?: Tone
}

const initialsOf = (name: string): string =>
  name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)

export function ClientReviews({
  description = 'Tiga nasabah menjelaskan apa yang berubah setelah pindah ke ReactBank.',
  items = testimonials,
  label = 'Kisah nasabah',
  spacing = 'lg',
  title = 'Jangan percaya klaim kami saja',
  tone = 'light',
}: ClientReviewsProps = {}) {
  const dark = tone === 'dark'

  if (!items?.length) {
    return null
  }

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

        <Carousel
          label="Ulasan nasabah"
          tone={tone}
          autoplay
          className="mt-12"
          itemClassName="basis-full lg:basis-[calc(50%-0.75rem)]"
        >
          {items.map((item, i) => (
            <article
              key={item.name ?? i}
              className={`flex h-full flex-col-reverse overflow-hidden rounded-2xl border sm:flex-row ${
                dark ? 'border-white/10 bg-white/5' : 'border-border bg-background'
              }`}
            >
              <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
                <blockquote
                  className={`text-lg leading-relaxed ${dark ? 'text-white' : 'text-title_black'}`}
                >
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <div className="mt-auto">
                  <p
                    className={`text-base font-semibold ${dark ? 'text-white' : 'text-title_black'}`}
                  >
                    {item.name}
                  </p>
                  <p
                    className={`text-sm ${dark ? 'text-paragraph_white' : 'text-paragraph_black'}`}
                  >
                    {item.role}
                  </p>
                </div>
              </div>

              <div
                className="flex min-h-40 items-center justify-center sm:w-40 sm:shrink-0"
                style={{
                  background: 'linear-gradient(160deg, #114a43 0%, #1c6b60 60%, #d1de6f 130%)',
                }}
                aria-hidden
              >
                <span className="text-title_black flex size-16 items-center justify-center rounded-full bg-white/90 text-xl font-bold">
                  {initialsOf(item.name ?? '')}
                </span>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </Section>
  )
}
