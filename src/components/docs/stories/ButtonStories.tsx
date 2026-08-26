import { PropsTable, Row, Story, StoryGroup } from '@/components/docs/Story'
import { Button, type ButtonVariant } from '@/components/ui/Button'

const lightVariants: ButtonVariant[] = [
  'primary',
  'secondary',
  'solid-black',
  'outline-primary',
  'outline-dark',
]

const darkVariants: ButtonVariant[] = ['primary', 'solid-white', 'outline-white']

export function ButtonStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Varian"
        description="Semua tombol memakai class dasar yang sama: pill radius 100 px dengan pseudo-element bulat yang naik dari bawah saat hover. Yang membedakan hanya warna isi dan garisnya."
      >
        <Story
          title="Di latar terang"
          description="primary untuk aksi utama, secondary untuk aksi utama di halaman yang sudah banyak warna primary, sisanya untuk aksi pendamping."
          code={`<Button href="/apply-loan" variant="primary">Buka Rekening</Button>
<Button variant="secondary">Kirim</Button>
<Button variant="outline-dark">Kembali</Button>`}
        >
          <Row>
            {lightVariants.map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
          </Row>
        </Story>

        <Story
          title="Di latar gelap"
          description="Di atas background secondary, pakai primary atau solid-white. outline-white untuk aksi sekunder."
          tone="dark"
          code={`<Button variant="primary">Mulai</Button>
<Button variant="outline-white">Pelajari</Button>`}
        >
          <Row>
            {darkVariants.map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
          </Row>
        </Story>
      </StoryGroup>

      <StoryGroup
        title="Sebagai tautan atau tombol"
        description="Ada `href` → dirender sebagai <Link> Next.js. Tanpa `href` → dirender sebagai <button> dan menerima semua atribut tombol."
      >
        <Story
          title="Tautan vs tombol"
          code={`{/* <Link href="..."> */}
<Button href="/contact" variant="secondary">Hubungi Kami</Button>

{/* <button type="submit"> */}
<Button type="submit" variant="primary">Kirim Pengajuan</Button>`}
        >
          <Row>
            <Button href="/contact" variant="secondary">
              Tautan ke /contact
            </Button>
            <Button type="button" variant="primary">
              Tombol biasa
            </Button>
          </Row>
        </Story>

        <Story
          title="Nonaktif"
          description="Tombol nonaktif tetap perlu dilemahkan secara visual — atribut disabled saja tidak mengubah tampilannya."
          code={`<Button type="button" disabled className="pointer-events-none opacity-40">
  Kembali
</Button>`}
        >
          <Row>
            <Button
              type="button"
              variant="outline-dark"
              disabled
              className="pointer-events-none opacity-40"
            >
              Nonaktif
            </Button>
            <Button type="button" variant="outline-dark">
              Aktif
            </Button>
          </Row>
        </Story>
      </StoryGroup>

      <StoryGroup title="Dengan ikon dan lebar penuh">
        <Story
          title="Ikon di kanan"
          description="Class dasarnya sudah inline-flex dengan gap 8 px, jadi ikon cukup ditaruh sebagai anak kedua."
          code={`<Button variant="primary">
  Lanjut
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" />
  </svg>
</Button>`}
        >
          <Row>
            <Button variant="primary">
              Lanjut
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
            <Button variant="outline-dark">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M19 12H5m6-6-6 6 6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Kembali
            </Button>
          </Row>
        </Story>

        <Story
          title="Lebar penuh"
          description="Dipakai di kartu harga dan formulir autentikasi."
          code={`<Button variant="secondary" className="w-full">Pilih Business</Button>`}
        >
          <div className="max-w-sm">
            <Button variant="secondary" className="w-full">
              Pilih Business
            </Button>
          </div>
        </Story>
      </StoryGroup>

      <StoryGroup title="Properti">
        <PropsTable
          rows={[
            {
              name: 'variant',
              type: "'primary' | 'secondary' | 'solid-black' | 'solid-white' | 'outline-primary' | 'outline-white' | 'outline-dark'",
              def: "'primary'",
              note: 'Menentukan warna isi dan garis.',
            },
            {
              name: 'href',
              type: 'string',
              note: 'Bila ada, komponen dirender sebagai <Link> Next.js.',
            },
            {
              name: 'className',
              type: 'string',
              note: 'Digabung setelah class dasar, jadi bisa menimpa (mis. w-full).',
            },
            {
              name: '...rest',
              type: "ComponentProps<'button'> | ComponentProps<typeof Link>",
              note: 'Semua atribut asli diteruskan: type, disabled, onClick, target, dsb.',
            },
          ]}
        />
      </StoryGroup>
    </div>
  )
}
