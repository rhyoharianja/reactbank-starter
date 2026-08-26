import type { SectionAction, Spacing, TextList, Tone } from '../../blocks/types'
import { toStringList } from '../../blocks/types'
import { Button } from '../../components/ui/Button'
import { type Accent, Card, FeatureCard } from '../../components/ui/Card'
import { Section, SectionHeading } from '../../components/ui/Section'
import { VideoPopup } from '../../components/ui/VideoPopup'
import { RichText } from '../../lib/richText'

/**
 * Section serbaguna yang menggantikan potongan markup yang dulu ditulis
 * langsung di tiap berkas halaman.
 *
 * Sebelumnya sembilan halaman punya satu sampai enam section buatan sendiri —
 * grid kartu fitur, daftar sertifikasi, cuplikan kode, ajakan bertindak. Isinya
 * tidak bisa disunting siapa pun tanpa menyentuh kode, dan bentuk yang sama
 * ditulis ulang di beberapa berkas dengan selisih kecil yang tidak disengaja.
 *
 * Yang ada di sini bukan komponen baru: semuanya memakai `Card`, `FeatureCard`,
 * `VideoPopup`, dan `SectionHeading` yang sudah ada. Yang baru hanya
 * pembungkusnya menjadi section berbasis props, supaya bisa jadi block Payload.
 */

/** Bagian judul yang sama di semua section di berkas ini. */
type Heading = {
  align?: 'center' | 'left'
  description?: string
  label?: string
  title?: string
}

const HeadingBlock = ({
  align = 'left',
  description,
  label,
  title,
  tone,
}: { tone?: Tone } & Heading) =>
  label || title || description ? (
    <SectionHeading
      align={align}
      className={align === 'center' ? 'mx-auto max-w-3xl' : 'max-w-2xl'}
      description={description}
      label={label}
      title={title}
      tone={tone}
    />
  ) : null

const COLUMNS: Record<string, string> = {
  '2': 'sm:grid-cols-2',
  '3': 'sm:grid-cols-2 lg:grid-cols-3',
  '4': 'sm:grid-cols-2 lg:grid-cols-4',
}

export type FeatureGridItem = {
  accent?: string
  description?: string
  title?: string
}

export type FeatureGridProps = Heading & {
  columns?: string
  items?: FeatureGridItem[]
  spacing?: Spacing
  /** `glass` untuk dipasang di atas latar gelap. */
  variant?: 'glass' | 'outline' | 'solid'
}

export function FeatureGrid({
  columns = '3',
  items = [],
  spacing = 'md-lg',
  variant = 'solid',
  ...heading
}: FeatureGridProps = {}) {
  return (
    <Section spacing={spacing}>
      <div className="container">
        <HeadingBlock {...heading} />
        <ul className={`mt-12 grid gap-6 ${COLUMNS[columns] ?? COLUMNS['3']}`}>
          {items.map((item, i) => (
            <li key={item.title ?? i}>
              <FeatureCard
                accent={(item.accent as Accent) ?? 'primary'}
                description={item.description ?? ''}
                title={item.title ?? ''}
                variant={variant}
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export type CardGridItem = {
  detail?: string
  /** Teks kecil di atas judul, mis. tahun pada linimasa. */
  eyebrow?: string
  title?: string
}

export type CardGridProps = Heading & {
  columns?: string
  items?: CardGridItem[]
  spacing?: Spacing
}

/** Kartu sederhana: judul dan keterangan, dengan teks kecil opsional di atasnya. */
export function CardGrid({
  columns = '4',
  items = [],
  spacing = 'md-lg',
  ...heading
}: CardGridProps = {}) {
  return (
    <Section spacing={spacing}>
      <div className="container">
        <HeadingBlock {...heading} />
        <ul className={`mt-12 grid gap-6 ${COLUMNS[columns] ?? COLUMNS['4']}`}>
          {items.map((item, i) => (
            <li key={item.title ?? i}>
              <Card className="flex h-full flex-col gap-3">
                {item.eyebrow ? (
                  <span className="text-secondary text-2xl font-bold">{item.eyebrow}</span>
                ) : null}
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-paragraph_black text-base">{item.detail}</p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export type CodeSampleProps = Heading & {
  code?: string
  spacing?: Spacing
}

/** Judul di kiri, cuplikan kode monospace di kartu gelap sebelah kanan. */
export function CodeSample({ code = '', spacing = 'md-lg', ...heading }: CodeSampleProps = {}) {
  return (
    <Section spacing={spacing}>
      <div className="container grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <HeadingBlock {...heading} />
        <Card className="bg-secondary! border-secondary! overflow-x-auto p-6! sm:p-8!">
          <pre className="text-paragraph_white font-mono text-sm leading-relaxed whitespace-pre">
            {code}
          </pre>
        </Card>
      </div>
    </Section>
  )
}

export type VideoFeatureProps = Heading & {
  caption?: string
  spacing?: Spacing
  videoTitle?: string
}

/** Judul di kiri, pemutar video di kanan. */
export function VideoFeature({
  caption,
  spacing = 'md',
  videoTitle = '',
  ...heading
}: VideoFeatureProps = {}) {
  return (
    <Section spacing={spacing}>
      <div className="container grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <HeadingBlock {...heading} />
        <VideoPopup caption={caption} title={videoTitle} />
      </div>
    </Section>
  )
}

export type CallToActionProps = Heading & {
  actions?: SectionAction[]
  spacing?: Spacing
  tone?: Tone
}

/** Ajakan bertindak: judul di kiri, tombol di kanan. */
export function CallToAction({
  actions = [],
  spacing = 'md-lg',
  tone = 'light',
  ...heading
}: CallToActionProps = {}) {
  return (
    <Section spacing={spacing} tone={tone}>
      <div className="container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <HeadingBlock {...heading} tone={tone} />
        {actions.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {actions.map((action, i) => (
              <Button
                href={action.href ?? '#'}
                key={action.label ?? i}
                variant={action.variant ?? 'secondary'}
              >
                {action.label}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </Section>
  )
}

export type ProseProps = Heading & {
  content?: unknown
  spacing?: Spacing
}

/**
 * Teks panjang bebas — halaman hukum, pengumuman, apa pun yang bentuknya
 * paragraf dan bukan susunan komponen.
 *
 * Isinya rich text, yang berarti TIDAK bisa disunting dari canvas Puck: Puck
 * hanya menerima field yang bisa dipetakan, dan rich text Lexical bukan salah
 * satunya. Blok ini disunting lewat form bawaan Payload — itu keputusan sadar,
 * bukan keterbatasan yang terlewat.
 */
export function Prose({ content, spacing = 'lg', ...heading }: ProseProps = {}) {
  const body = <RichText value={content} />

  return (
    <Section spacing={spacing}>
      <div className="container flex max-w-3xl flex-col gap-6">
        <HeadingBlock {...heading} />
        {body}
      </div>
    </Section>
  )
}

export type PricingPlan = {
  features?: TextList
  /** Menonjolkan satu paket sebagai pilihan utama. */
  highlight?: boolean
  highlightLabel?: string
  name?: string
  note?: string
  price?: string
  variant?: 'outline' | 'solid'
}

export type PricingPlansProps = Heading & {
  items?: PricingPlan[]
  spacing?: Spacing
}

/** Kartu paket harga: nama, harga, catatan, dan daftar fitur bercentang. */
export function PricingPlans({
  items = [],
  spacing = 'md-lg',
  ...heading
}: PricingPlansProps = {}) {
  return (
    <Section spacing={spacing}>
      <div className="container">
        <HeadingBlock align="center" {...heading} />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {items.map((plan, i) => (
            <Card
              key={plan.name ?? i}
              variant={plan.variant ?? 'outline'}
              className={
                plan.highlight
                  ? 'border-secondary! flex h-full flex-col gap-6 shadow-[0_30px_60px_-40px_rgba(17,74,67,0.6)]'
                  : 'flex h-full flex-col gap-6'
              }
            >
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  {plan.highlight ? (
                    <span className="bg-primary text-title_black rounded-[100px] px-3 py-1 text-xs font-semibold">
                      {plan.highlightLabel ?? 'Paling dipilih'}
                    </span>
                  ) : null}
                </div>
                <p className="text-title_black mt-4 text-3xl font-bold">{plan.price}</p>
                <p className="text-paragraph_black text-sm">{plan.note}</p>
              </div>

              <ul className="flex flex-col gap-3">
                {toStringList(plan.features).map((feature) => (
                  <li
                    key={feature}
                    className="text-paragraph_black flex items-start gap-3 text-base"
                  >
                    <span
                      className="bg-primary text-title_black mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full"
                      aria-hidden
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                        <path
                          d="m5 13 4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  )
}
