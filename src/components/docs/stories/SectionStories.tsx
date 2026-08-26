import { PropsTable, Row, Story, StoryGroup } from '@/components/docs/Story'
import { Section, SectionHeading, SectionLabel } from '@/components/ui/Section'

const spacings = [
  {
    name: 'section-spacing-lg',
    value: '56 → 80 → 96 → 100 px',
    use: 'Section utuh yang berdiri sendiri.',
  },
  { name: 'section-spacing-md', value: '28 → 40 → 50 px', use: 'Section pendukung atau sisipan.' },
  {
    name: 'section-spacing-lg-md',
    value: 'atas penuh, bawah separuh',
    use: 'Section pertama dari sepasang yang menyatu.',
  },
  {
    name: 'section-spacing-md-lg',
    value: 'atas separuh, bawah penuh',
    use: 'Section kedua dari sepasang yang menyatu.',
  },
]

export function SectionStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="SectionLabel"
        description="Kapsul huruf kapital dengan titik primary. Selalu berada di atas judul section sebagai penanda kategori."
      >
        <Story title="Dua rona" code={`<SectionLabel>Layanan utama</SectionLabel>`}>
          <Row>
            <SectionLabel>Layanan utama</SectionLabel>
            <SectionLabel>Kalkulator angsuran</SectionLabel>
          </Row>
        </Story>

        <Story
          title="Di latar gelap"
          tone="dark"
          code={`<SectionLabel tone="dark">…</SectionLabel>`}
        >
          <Row>
            <SectionLabel tone="dark">Indikator kepercayaan</SectionLabel>
            <SectionLabel tone="dark">Protokol keamanan</SectionLabel>
          </Row>
        </Story>
      </StoryGroup>

      <StoryGroup
        title="SectionHeading"
        description="Label + judul + deskripsi dalam satu komponen, supaya jarak dan skala tipografi antar-section selalu sama."
      >
        <Story
          title="Rata kiri"
          code={`<SectionHeading
  label="Layanan utama"
  title="Solusi lengkap untuk perbankan modern"
  description="Enam pilar produk yang bisa dipakai terpisah maupun sebagai satu sistem."
/>`}
        >
          <SectionHeading
            label="Layanan utama"
            title="Solusi lengkap untuk perbankan modern"
            description="Enam pilar produk yang bisa dipakai terpisah maupun sebagai satu sistem keuangan utuh."
          />
        </Story>

        <Story
          title="Rata tengah"
          description="Untuk section yang isinya grid simetris. Padukan dengan mx-auto max-w-3xl agar deskripsinya tidak terlalu lebar."
          code={`<SectionHeading
  align="center"
  label="…"
  title="…"
  className="mx-auto max-w-3xl"
/>`}
        >
          <SectionHeading
            align="center"
            label="Indikator kepercayaan"
            title="Menggerakkan masa depan keuangan digital"
            description="Platform kami berdiri di atas transparansi, performa tinggi, dan keamanan tingkat institusi."
            className="mx-auto max-w-3xl"
          />
        </Story>

        <Story
          title="Di latar gelap dan level heading lain"
          description="Prop `as` mengganti tag heading tanpa mengubah ukurannya — pakai untuk menjaga urutan h1→h2→h3."
          tone="dark"
          code={`<SectionHeading tone="dark" as="h3" label="…" title="…" />`}
        >
          <SectionHeading
            tone="dark"
            as="h3"
            label="Keunggulan eksklusif"
            title="Satu kartu untuk semua perjalanan global Anda"
            description="Buka rekening multi-currency instan dengan standar keamanan tertinggi."
          />
        </Story>
      </StoryGroup>

      <StoryGroup
        title="Section"
        description="Membungkus rona latar dan ritme padding vertikal. Isi section tetap perlu dibungkus .container sendiri."
      >
        <Story
          title="Ritme padding"
          description="Empat utility spacing yang tersedia beserta peruntukannya."
          contained={false}
          code={`<Section spacing="lg">…</Section>
<Section tone="dark" spacing="md-lg">…</Section>`}
        >
          <div className="overflow-x-auto">
            <table className="transaction-table">
              <caption className="sr-only">Utility ritme section</caption>
              <thead>
                <tr>
                  <th scope="col">Utility</th>
                  <th scope="col">Padding blok</th>
                  <th scope="col">Dipakai untuk</th>
                </tr>
              </thead>
              <tbody>
                {spacings.map((item) => (
                  <tr key={item.name}>
                    <td className="font-mono text-sm font-semibold whitespace-nowrap">
                      {item.name}
                    </td>
                    <td className="whitespace-nowrap">{item.value}</td>
                    <td>{item.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Story>

        <Story
          title="Rona terang dan gelap bersanding"
          description="Pratinjau di bawah memakai spacing md agar ringkas; di halaman sebenarnya biasanya lg."
          contained={false}
          code={`<Section spacing="md">
  <div className="container">…</div>
</Section>`}
        >
          <div>
            <Section spacing="md">
              <div className="container">
                <SectionHeading as="h4" label="Rona terang" title="Latar background" />
              </div>
            </Section>
            <Section tone="dark" spacing="md">
              <div className="container">
                <SectionHeading as="h4" tone="dark" label="Rona gelap" title="Latar secondary" />
              </div>
            </Section>
          </div>
        </Story>
      </StoryGroup>

      <StoryGroup title="Properti">
        <PropsTable
          rows={[
            {
              name: 'Section.tone',
              type: "'light' | 'dark'",
              def: "'light'",
              note: 'dark memakai latar secondary + teks paragraph_white.',
            },
            {
              name: 'Section.spacing',
              type: "'lg' | 'md' | 'lg-md' | 'md-lg' | 'none'",
              def: "'lg'",
              note: 'Ritme padding vertikal.',
            },
            { name: 'Section.id', type: 'string', note: 'Untuk tautan lompat, mis. #kalkulator.' },
            {
              name: 'SectionHeading.align',
              type: "'left' | 'center'",
              def: "'left'",
              note: 'Perataan label, judul, dan deskripsi.',
            },
            {
              name: 'SectionHeading.as',
              type: 'ElementType',
              def: "'h2'",
              note: 'Tag heading; ukuran tidak berubah.',
            },
          ]}
        />
      </StoryGroup>
    </div>
  )
}
