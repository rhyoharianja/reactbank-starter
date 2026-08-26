import type { ComponentType } from 'react'

import { AccordionStories } from '@/components/docs/stories/AccordionStories'
import { ButtonStories } from '@/components/docs/stories/ButtonStories'
import { CardStories } from '@/components/docs/stories/CardStories'
import { CarouselStories } from '@/components/docs/stories/CarouselStories'
import { CounterStories } from '@/components/docs/stories/CounterStories'
import { FormStories } from '@/components/docs/stories/FormStories'
import { LogoStories } from '@/components/docs/stories/LogoStories'
import { MarqueeStories } from '@/components/docs/stories/MarqueeStories'
import { SectionBlockStories } from '@/components/docs/stories/SectionBlockStories'
import { SectionStories } from '@/components/docs/stories/SectionStories'
import { TableStories } from '@/components/docs/stories/TableStories'
import { TabsStories } from '@/components/docs/stories/TabsStories'
import { VideoPopupStories } from '@/components/docs/stories/VideoPopupStories'

export type StoryEntry = {
  slug: string
  name: string
  tagline: string
  category:
    'Fondasi' | 'Aksi & Navigasi' | 'Masukan' | 'Penyingkap' | 'Tampilan Data' | 'Blok Halaman'
  /** Modul komponen ini di dalam project. */
  source: string
  Content: ComponentType
}

/**
 * Katalog komponen. Setiap entri jadi satu rute `/storybook/<slug>`, dan
 * urutannya menentukan urutan di sidebar maupun di halaman indeks.
 */
export const storyEntries: StoryEntry[] = [
  {
    slug: 'button',
    name: 'Button',
    tagline: 'Tujuh varian tombol pill dengan efek isi-dari-bawah.',
    category: 'Aksi & Navigasi',
    source: 'src/components/ui/Button.tsx',
    Content: ButtonStories,
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    tagline: 'Nav kapsul dan nav kartu, dengan navigasi tombol panah.',
    category: 'Aksi & Navigasi',
    source: 'src/components/ui/Tabs.tsx',
    Content: TabsStories,
  },
  {
    slug: 'logo',
    name: 'Logo',
    tagline: 'Monogram + wordmark, mengikuti rona latarnya.',
    category: 'Fondasi',
    source: 'src/components/ui/Logo.tsx',
    Content: LogoStories,
  },
  {
    slug: 'section',
    name: 'Section',
    tagline: 'Pembungkus section, judul, dan label kategori.',
    category: 'Fondasi',
    source: 'src/components/ui/Section.tsx',
    Content: SectionStories,
  },
  {
    slug: 'card',
    name: 'Card',
    tagline: 'Card, FeatureCard enam aksen, dan Stat.',
    category: 'Tampilan Data',
    source: 'src/components/ui/Card.tsx',
    Content: CardStories,
  },
  {
    slug: 'form',
    name: 'Form',
    tagline: 'Sepuluh kontrol form dalam satu modul, dua rona.',
    category: 'Masukan',
    source: 'src/components/ui/Form.tsx',
    Content: FormStories,
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    tagline: 'Varian FAQ dan varian bernomor.',
    category: 'Penyingkap',
    source: 'src/components/ui/Accordion.tsx',
    Content: AccordionStories,
  },
  {
    slug: 'carousel',
    name: 'Carousel',
    tagline: 'Slider scroll-snap dengan autoplay, dots, dan panah.',
    category: 'Penyingkap',
    source: 'src/components/ui/Carousel.tsx',
    Content: CarouselStories,
  },
  {
    slug: 'video-popup',
    name: 'VideoPopup',
    tagline: 'Thumbnail dengan tombol play yang membuka modal.',
    category: 'Penyingkap',
    source: 'src/components/ui/VideoPopup.tsx',
    Content: VideoPopupStories,
  },
  {
    slug: 'counter',
    name: 'Counter',
    tagline: 'Angka yang menghitung naik saat masuk viewport.',
    category: 'Tampilan Data',
    source: 'src/components/ui/Counter.tsx',
    Content: CounterStories,
  },
  {
    slug: 'table',
    name: 'Table',
    tagline: 'Tabel data dengan baris ganjil-genap.',
    category: 'Tampilan Data',
    source: 'globals.css → .transaction-table',
    Content: TableStories,
  },
  {
    slug: 'marquee',
    name: 'Marquee',
    tagline: 'Baris berjalan tanpa JavaScript.',
    category: 'Tampilan Data',
    source: 'src/components/ui/Marquee.tsx',
    Content: MarqueeStories,
  },
  {
    slug: 'sections',
    name: 'Blok Halaman',
    tagline: 'Ke-29 section siap pakai beserta halaman pemakainya.',
    category: 'Blok Halaman',
    source: 'src/components/sections/',
    Content: SectionBlockStories,
  },
]

export const storyCategories = [
  'Fondasi',
  'Aksi & Navigasi',
  'Masukan',
  'Penyingkap',
  'Tampilan Data',
  'Blok Halaman',
] as const

export function findStory(slug: string) {
  return storyEntries.find((entry) => entry.slug === slug)
}
