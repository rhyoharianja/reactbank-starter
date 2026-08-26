import { PropsTable, Row, Story, StoryGroup } from '@/components/docs/Story'
import { Logo } from '@/components/ui/Logo'

export function LogoStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Wordmark"
        description="Monogram 36×36 px beradius 10 px, ditambah wordmark. Selalu berupa tautan ke beranda dengan aria-label eksplisit."
      >
        <Story title="Di latar gelap" tone="dark" code={`<Logo />`}>
          <Logo />
        </Story>

        <Story title="Di latar terang" code={`<Logo tone="light" />`}>
          <Logo tone="light" />
        </Story>

        <Story
          title="Berdampingan dengan elemen lain"
          description="Monogram memakai warna tetap (primary + secondary) supaya identitasnya konsisten; hanya wordmark yang mengikuti rona."
          contained
        >
          <Row className="gap-10">
            <Logo tone="light" />
            <span className="bg-border h-8 w-px" aria-hidden />
            <span className="text-paragraph_black text-base">Ukuran ikon tetap 36 px</span>
          </Row>
        </Story>
      </StoryGroup>

      <StoryGroup title="Properti">
        <PropsTable
          rows={[
            {
              name: 'tone',
              type: "'light' | 'dark'",
              def: "'dark'",
              note: 'dark berarti dipakai di atas latar gelap, jadi wordmark berwarna putih.',
            },
            {
              name: 'className',
              type: 'string',
              note: 'Ditambahkan pada elemen tautan pembungkus.',
            },
          ]}
        />
      </StoryGroup>

      <StoryGroup title="Aturan pakai">
        <Story title="Do & don't" contained={false}>
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-2">
            <div className="flex flex-col gap-3">
              <h4 className="text-navy_green text-lg font-semibold">Lakukan</h4>
              <ul className="text-paragraph_black flex flex-col gap-2 text-base">
                <li>Pakai komponen ini, jangan menyalin SVG-nya ke tempat lain.</li>
                <li>Beri ruang kosong minimal setinggi monogram di sekelilingnya.</li>
                <li>Di latar gelap pakai tone default, di latar terang pakai tone light.</li>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-wine_berry text-lg font-semibold">Hindari</h4>
              <ul className="text-paragraph_black flex flex-col gap-2 text-base">
                <li>Mengubah warna monogram atau memberinya efek bayangan.</li>
                <li>Menaruh logo di atas gambar berpola tanpa lapisan gelap.</li>
                <li>Menskalakan monogram lebih kecil dari 28 px.</li>
              </ul>
            </div>
          </div>
        </Story>
      </StoryGroup>
    </div>
  )
}
