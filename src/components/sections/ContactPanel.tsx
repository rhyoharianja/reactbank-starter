import type { Spacing } from '../../blocks/types'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Field, FieldRow, Input, Select, Textarea } from '../../components/ui/Form'
import { Section, SectionHeading } from '../../components/ui/Section'

/**
 * Kanal kontak di kiri, formulir pesan di kanan.
 *
 * Kanal dan teksnya berasal dari props; STRUKTUR formulirnya tidak. Field, jenis
 * masukan, dan validasi bawaan peramban tetap di kode — menjadikannya dapat
 * disusun dari CMS berarti menyimpan definisi formulir sebagai data, dan
 * kesalahan konfigurasi di sana muncul sebagai formulir yang tidak bisa dikirim,
 * bukan sebagai kesalahan yang terlihat saat disunting.
 *
 * Yang bisa diatur editor: judul, label kanal, dan pilihan topik.
 */

export type ContactChannel = {
  href?: null | string
  label?: null | string
  value?: null | string
}

export type ContactPanelProps = {
  channels?: ContactChannel[]
  channelsLabel?: string
  channelsTitle?: string
  formTitle?: string
  spacing?: Spacing
  submitLabel?: string
  /** Pilihan pada dropdown topik. */
  topics?: { label?: null | string; value?: null | string }[]
}

export const DEFAULT_TOPICS = [
  { label: 'Pertanyaan produk', value: 'produk' },
  { label: 'Kemitraan', value: 'kemitraan' },
  { label: 'Dukungan teknis / API', value: 'teknis' },
  { label: 'Media & pers', value: 'media' },
]

export function ContactPanel({
  channels = [],
  channelsLabel = 'Kanal',
  channelsTitle = 'Cara tercepat menghubungi kami',
  formTitle = 'Kirim pesan',
  spacing = 'lg',
  submitLabel = 'Kirim Pesan',
  topics = DEFAULT_TOPICS,
}: ContactPanelProps = {}) {
  const topicOptions = topics.length > 0 ? topics : DEFAULT_TOPICS

  return (
    <Section spacing={spacing}>
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <SectionHeading label={channelsLabel} title={channelsTitle} />
          <ul className="flex flex-col gap-4">
            {channels.map((channel, i) => (
              <li key={channel.label ?? i}>
                <Card className="p-6!">
                  <span className="text-paragraph_black text-sm">{channel.label}</span>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      className="text-title_black hover:text-secondary mt-1 block text-lg font-semibold transition-colors"
                    >
                      {channel.value}
                    </a>
                  ) : (
                    <p className="text-title_black mt-1 text-lg font-semibold">{channel.value}</p>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </div>

        <form className="border-border flex flex-col gap-6 rounded-2xl border bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold">{formTitle}</h2>
          <FieldRow>
            <Field label="Nama" htmlFor="contact-name">
              <Input id="contact-name" name="name" autoComplete="name" required />
            </Field>
            <Field label="Email" htmlFor="contact-email">
              <Input id="contact-email" name="email" type="email" autoComplete="email" required />
            </Field>
          </FieldRow>
          <Field label="Topik" htmlFor="contact-topic">
            <Select id="contact-topic" name="topic" defaultValue={topicOptions[0]?.value ?? ''}>
              {topicOptions.map((topic, i) => (
                <option key={topic.value ?? i} value={topic.value ?? ''}>
                  {topic.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Pesan" htmlFor="contact-message">
            <Textarea id="contact-message" name="message" rows={6} required />
          </Field>
          <Button type="submit" variant="secondary" className="self-start">
            {submitLabel}
          </Button>
        </form>
      </div>
    </Section>
  )
}
