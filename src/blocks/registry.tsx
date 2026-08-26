import type { ReactNode } from 'react'

import { About } from '../components/sections/About'
import { Advantages } from '../components/sections/Advantages'
import { Awards } from '../components/sections/Awards'
import { Benefits } from '../components/sections/Benefits'
import { BlogGrid } from '../components/sections/BlogGrid'
import { BlogPreview } from '../components/sections/BlogPreview'
import { CalculatorTabs } from '../components/sections/CalculatorTabs'
import { CaseStudies } from '../components/sections/CaseStudies'
import { ClientReviews } from '../components/sections/ClientReviews'
import { ContactPanel } from '../components/sections/ContactPanel'
import { CreditTiers, Documents } from '../components/sections/Documents'
import { EligibilityForm } from '../components/sections/EligibilityForm'
import { Faq } from '../components/sections/Faq'
import { FxRates } from '../components/sections/FxRates'
import {
  CallToAction,
  CardGrid,
  CodeSample,
  FeatureGrid,
  PricingPlans,
  Prose,
  VideoFeature,
} from '../components/sections/Generic'
import { GlobalInfrastructure } from '../components/sections/GlobalInfrastructure'
import { Hero } from '../components/sections/Hero'
import { HeroLight } from '../components/sections/HeroLight'
import { Integrations } from '../components/sections/Integrations'
import { LoanCalculator } from '../components/sections/LoanCalculator'
import { LoanCategories, TransactionHistory } from '../components/sections/LoanCategories'
import { LoanForm } from '../components/sections/LoanForm'
import { PageHero } from '../components/sections/PageHero'
import { SavingsCalculator } from '../components/sections/SavingsCalculator'
import { SecurityProtocols, TechStack } from '../components/sections/SecurityProtocols'
import { ServicesGrid } from '../components/sections/ServicesGrid'
import { StepFlow } from '../components/sections/StepFlow'
import { Team } from '../components/sections/Team'
import { Testimonials } from '../components/sections/Testimonials'
import { TrustIndicators } from '../components/sections/TrustIndicators'

/**
 * Peta `blockType` Payload → komponen section.
 *
 * Daftar ini tinggal di FRONTEND, bukan di CMS, walaupun keduanya memakainya.
 * Alasannya: komponennya milik frontend. Kalau CMS menyimpan daftarnya sendiri,
 * akan ada dua daftar yang harus disamakan manual, dan yang pertama kali lupa
 * diperbarui adalah yang jarang dibuka — canvas editor akan diam-diam kehilangan
 * satu blok tanpa pesan apa pun.
 *
 * CMS meng-import berkas ini lewat alias `@fe/blocks/registry`.
 *
 * Kuncinya WAJIB sama dengan `slug` block Payload. Di situlah frontend dan
 * canvas Puck bertemu; kalau berbeda, editor menampilkan sesuatu yang tidak
 * pernah tayang.
 *
 * Yang TIDAK ada di sini: `AuthShell`. Ia pembungkus halaman autentikasi yang
 * isinya datang dari `children`, bukan section yang bisa disusun editor.
 */

/**
 * Props komponen block sengaja longgar.
 *
 * Bentuknya ditentukan definisi block Payload saat runtime, jadi tipe ketat di
 * sini hanya memindahkan pemeriksaan ke tempat yang tidak bisa memeriksanya.
 */
export type BlockComponent = (props: Record<string, unknown>) => ReactNode

const rawBlockComponents: Record<string, BlockComponent> = {
  about: About as BlockComponent,
  advantages: Advantages as BlockComponent,
  awards: Awards as BlockComponent,
  benefits: Benefits as BlockComponent,
  blogGrid: BlogGrid as BlockComponent,
  blogPreview: BlogPreview as BlockComponent,
  calculatorTabs: CalculatorTabs as BlockComponent,
  callToAction: CallToAction as BlockComponent,
  cardGrid: CardGrid as BlockComponent,
  caseStudies: CaseStudies as BlockComponent,
  clientReviews: ClientReviews as BlockComponent,
  codeSample: CodeSample as BlockComponent,
  contactPanel: ContactPanel as BlockComponent,
  creditTiers: CreditTiers as BlockComponent,
  documents: Documents as BlockComponent,
  eligibilityForm: EligibilityForm as BlockComponent,
  faq: Faq as BlockComponent,
  featureGrid: FeatureGrid as BlockComponent,
  fxRates: FxRates as BlockComponent,
  globalInfrastructure: GlobalInfrastructure as BlockComponent,
  hero: Hero as BlockComponent,
  heroLight: HeroLight as BlockComponent,
  integrations: Integrations as BlockComponent,
  loanCalculator: LoanCalculator as BlockComponent,
  loanCategories: LoanCategories as BlockComponent,
  loanForm: LoanForm as BlockComponent,
  pageHero: PageHero as BlockComponent,
  pricingPlans: PricingPlans as BlockComponent,
  prose: Prose as BlockComponent,
  savingsCalculator: SavingsCalculator as BlockComponent,
  securityProtocols: SecurityProtocols as BlockComponent,
  servicesGrid: ServicesGrid as BlockComponent,
  stepFlow: StepFlow as BlockComponent,
  team: Team as BlockComponent,
  techStack: TechStack as BlockComponent,
  testimonials: Testimonials as BlockComponent,
  transactionHistory: TransactionHistory as BlockComponent,
  trustIndicators: TrustIndicators as BlockComponent,
  videoFeature: VideoFeature as BlockComponent,
}

/**
 * Membuang props bernilai `null` sebelum komponen menerimanya.
 *
 * Payload menulis `null` untuk field yang dikosongkan, sementara nilai bawaan
 * parameter TypeScript hanya berlaku untuk `undefined`. Akibatnya `null` lolos
 * apa adanya ke dalam komponen: `defaultRate = 9.5` menjadi `null`, lalu
 * `null.toLocaleString()` menjatuhkan seluruh halaman dengan 500.
 *
 * Dibungkus di sini, bukan ditambal di tiap komponen: yang menghasilkan `null`
 * adalah satu sumber yang sama, dan jalur yang memakainya ada dua — frontend
 * produksi dan canvas Puck.
 */
const dropNulls = (props: Record<string, unknown>): Record<string, unknown> => {
  const out: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(props)) {
    if (value !== null) {
      out[key] = value
    }
  }
  return out
}

export const blockComponents: Record<string, BlockComponent> = Object.fromEntries(
  Object.entries(rawBlockComponents).map(([slug, Component]) => [
    slug,
    // Dirender sebagai JSX, BUKAN dipanggil sebagai fungsi: komponen `'use
    // client'` tidak boleh dipanggil dari server — ia hanya boleh dirender.
    (props: Record<string, unknown>) => <Component {...dropNulls(props)} />,
  ]),
)

export type BlockRow = { blockType?: string; id?: string } & Record<string, unknown>

/**
 * Merender array blocks Payload apa adanya.
 *
 * FAIL-SOFT: `blockType` yang tidak dikenal dilewatkan, bukan dijadikan error.
 * Frontend dan CMS adalah dua deploy terpisah di dua domain, jadi frontend versi
 * lama PASTI akan menerima blok baru pada suatu titik. Meruntuhkan seluruh
 * halaman karena satu blok jauh lebih mahal daripada kehilangan satu blok.
 */
export const BlockRenderer = ({
  blocks,
  onUnknown,
}: {
  blocks: BlockRow[] | null | undefined
  onUnknown?: (blockType: string) => void
}): ReactNode => {
  /** Nilai yang bentuknya "daftar block" — inilah yang disebut slot. */
  const isSlot = (value: unknown): value is BlockRow[] =>
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) => typeof item === 'object' && item !== null && 'blockType' in item)

  const renderList = (rows: BlockRow[] | null | undefined, depth: number): ReactNode => {
    // Batas kedalaman: slot bisa berisi slot, dan data yang rusak bisa
    // melingkar. Tanpa batas, satu dokumen buruk menggantung seluruh render.
    if (!Array.isArray(rows) || depth > 12) {
      return null
    }
    return rows.map((row, i) => {
      const slug = row.blockType
      const Component = slug ? blockComponents[slug] : undefined
      if (!Component || !slug) {
        if (slug) {
          onUnknown?.(slug)
        }
        return null
      }

      /*
       * Slot dirender DI SINI menjadi ReactNode, bukan dioper sebagai fungsi
       * `renderSlot`.
       *
       * Versi sebelumnya mengoper fungsi ke setiap komponen. React Server
       * Components melarang fungsi menyeberang ke komponen klien, jadi setiap
       * halaman yang memuat satu saja block `'use client'` — kalkulator,
       * formulir, hero — gagal dengan 500 dan pesan yang menunjuk ke
       * `renderSlot`, bukan ke bloknya. Selama halaman CMS hanya berisi block
       * server, kesalahan ini tidak pernah terlihat.
       */
      const props: Record<string, unknown> = {}
      for (const [key, value] of Object.entries(row)) {
        props[key] = isSlot(value) ? renderList(value, depth + 1) : value
      }

      return <Component key={(row.id as string | undefined) ?? `${slug}-${i}`} {...props} />
    })
  }

  return renderList(blocks, 0)
}
