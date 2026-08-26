import type { Metadata } from 'next'

import { CaseStudies } from '@/components/sections/CaseStudies'
import { ClientReviews } from '@/components/sections/ClientReviews'
import { PageHero } from '@/components/sections/PageHero'
import { getCaseStudies, toCaseStudyCard } from '@/lib/content-api'

export const metadata: Metadata = {
  title: 'Studi Kasus',
  description: 'Hasil nyata yang dicapai nasabah ReactBank, lengkap dengan angkanya.',
}

export default async function CaseStudyPage() {
  const items = await getCaseStudies()

  return (
    <>
      <PageHero
        label="Studi kasus"
        title="Angka dulu, cerita kemudian"
        description="Tiga penugasan yang kami dokumentasikan lengkap: masalah awal, yang kami ubah, dan hasil terukurnya."
        breadcrumbs={[{ label: 'Studi Kasus' }]}
      />
      {/*
        Daftar diteruskan dari CMS. Tanpa `items`, komponennya jatuh ke data
        statis frontend — dan halaman studi kasus akan menampilkan tiga entri
        lama yang tidak ada hubungannya dengan isi CMS.
      */}
      <CaseStudies items={items.map(toCaseStudyCard)} spacing="lg-md" />
      <ClientReviews />
    </>
  )
}
