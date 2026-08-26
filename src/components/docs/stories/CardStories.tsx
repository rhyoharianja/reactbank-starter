import { PropsTable, Row, Story, StoryGroup } from '@/components/docs/Story'
import { Card, FeatureCard, Stat, type Accent } from '@/components/ui/Card'

const accents: Accent[] = [
  'primary',
  'secondary',
  'cool_blue',
  'navy_green',
  'wine_berry',
  'marine',
]

export function CardStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Card"
        description="Pembungkus dasar: radius 16 px, padding 24 px (32 px dari breakpoint sm), garis yang berubah jadi primary saat hover."
      >
        <Story
          title="Varian solid dan outline"
          code={`<Card>Isi kartu</Card>
<Card variant="outline">Tanpa latar putih</Card>`}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <Card>
              <h4 className="text-lg font-semibold">solid</h4>
              <p className="text-paragraph_black mt-2 text-base">
                Latar putih. Dipakai di atas background halaman yang abu muda.
              </p>
            </Card>
            <Card variant="outline">
              <h4 className="text-lg font-semibold">outline</h4>
              <p className="text-paragraph_black mt-2 text-base">
                Latar transparan. Dipakai bila kartu berdampingan dengan kartu solid.
              </p>
            </Card>
          </div>
        </Story>

        <Story
          title="Varian glass"
          description="Hanya untuk di atas background secondary: garis dan latar putih 10% plus backdrop-blur 34 px."
          tone="dark"
          code={`<Card variant="glass">Isi kartu</Card>`}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <Card variant="glass">
              <h4 className="text-lg font-semibold text-white">glass</h4>
              <p className="text-paragraph_white mt-2 text-base">
                Sama dengan utility <code className="font-mono">glass-card</code>.
              </p>
            </Card>
            <Card variant="glass">
              <h4 className="text-lg font-semibold text-white">glass</h4>
              <p className="text-paragraph_white mt-2 text-base">
                Dipakai di hero, kalkulator, dan protokol keamanan.
              </p>
            </Card>
          </div>
        </Story>
      </StoryGroup>

      <StoryGroup
        title="FeatureCard"
        description="Kartu fitur: kotak ikon berwarna yang terangkat saat kartu di-hover, lalu judul dan deskripsi."
      >
        <Story
          title="Enam aksen"
          description="Aksen dipilih dari token warna, bukan warna bebas. Ikon default memakai huruf pertama judul."
          code={`<FeatureCard
  title="Rekening Multi-Currency"
  description="Satu rekening untuk IDR, USD, EUR, dan SGD."
  accent="primary"
/>`}
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {accents.map((accent) => (
              <FeatureCard
                key={accent}
                title={accent}
                description="Contoh deskripsi singkat untuk memperlihatkan tinggi kartu yang seragam."
                accent={accent}
              />
            ))}
          </div>
        </Story>

        <Story
          title="Dengan ikon sendiri"
          description="Prop `icon` menimpa ikon huruf. Ukuran kotaknya tetap 48 px."
          code={`<FeatureCard
  title="Keamanan"
  description="..."
  accent="secondary"
  icon={<svg width="20" height="20" viewBox="0 0 24 24">...</svg>}
/>`}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <FeatureCard
              title="Terenkripsi"
              description="Ikon dikirim lewat prop icon, mewarisi warna teks dari aksennya."
              accent="secondary"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              }
            />
            <FeatureCard
              title="Di latar gelap"
              description="Varian glass membuat teks otomatis jadi putih."
              accent="primary"
              variant="glass"
              className="bg-secondary!"
            />
          </div>
        </Story>
      </StoryGroup>

      <StoryGroup
        title="Stat"
        description="Angka besar + label. Rona dark memakai warna primary untuk angkanya, rona light memakai title_black."
      >
        <Story
          title="Dua rona"
          code={`<Stat value="99,99%" label="Ketersediaan sistem" tone="light" />
<Stat value="Rp 84 T" label="Volume transaksi" />`}
        >
          <Row className="gap-12">
            <Stat value="99,99%" label="Ketersediaan sistem" tone="light" />
            <Stat value="4,2 jt" label="Pengguna aktif" tone="light" />
            <Stat value="ISO 27001" label="Sertifikasi" tone="light" />
          </Row>
        </Story>

        <Story
          title="Di latar gelap"
          tone="dark"
          code={`<Stat value="128+" label="Mitra institusi" />`}
        >
          <Row className="gap-12">
            <Stat value="128+" label="Mitra institusi" />
            <Stat value="<3 dtk" label="Rata-rata settlement" />
          </Row>
        </Story>
      </StoryGroup>

      <StoryGroup title="Properti">
        <PropsTable
          rows={[
            {
              name: 'Card.variant',
              type: "'solid' | 'glass' | 'outline'",
              def: "'solid'",
              note: 'Glass hanya untuk latar gelap.',
            },
            {
              name: 'FeatureCard.accent',
              type: 'Accent',
              def: "'primary'",
              note: 'Enam token warna aksen.',
            },
            {
              name: 'FeatureCard.icon',
              type: 'ReactNode',
              note: 'Menimpa ikon huruf pertama judul.',
            },
            {
              name: 'Stat.tone',
              type: "'light' | 'dark'",
              def: "'dark'",
              note: 'Menentukan warna angka dan label.',
            },
          ]}
        />
      </StoryGroup>
    </div>
  )
}
