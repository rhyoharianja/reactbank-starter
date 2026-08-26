import { PropsTable, Story, StoryGroup } from '@/components/docs/Story'
import { Marquee } from '@/components/ui/Marquee'
import { integrations } from '@/lib/site'

export function MarqueeStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Baris berjalan"
        description="Daftar digandakan dua kali lalu di-translate -50%, sehingga loop-nya mulus tanpa JavaScript. Salinan kedua diberi aria-hidden agar tidak dibaca dua kali."
      >
        <Story
          title="Rona gelap"
          description="Berhenti saat pointer masuk. Tepi kiri-kanan dilembutkan dengan mask gradien."
          tone="dark"
          contained={false}
          code={`<Marquee items={integrations} />`}
        >
          <div className="py-8">
            <Marquee items={integrations} />
          </div>
        </Story>

        <Story
          title="Rona terang"
          contained={false}
          code={`<Marquee items={integrations} tone="light" />`}
        >
          <div className="py-8">
            <Marquee items={integrations} tone="light" />
          </div>
        </Story>

        <Story
          title="Dua baris berlawanan kecepatan"
          description="Baris kedua memakai daftar terbalik dan durasi animasi berbeda lewat className."
          tone="dark"
          contained={false}
          code={`<Marquee items={integrations} />
<Marquee
  items={[...integrations].reverse()}
  className="[&_ul]:[animation-duration:52s]"
/>`}
        >
          <div className="flex flex-col gap-3 py-8">
            <Marquee items={integrations} />
            <Marquee
              items={[...integrations].reverse()}
              className="[&_ul]:[animation-duration:52s]"
            />
          </div>
        </Story>
      </StoryGroup>

      <StoryGroup title="Properti">
        <PropsTable
          rows={[
            { name: 'items', type: 'string[]', note: 'Wajib. Isi tiap kapsul.' },
            {
              name: 'tone',
              type: "'light' | 'dark'",
              def: "'dark'",
              note: 'Warna kapsul dan garisnya.',
            },
            {
              name: 'className',
              type: 'string',
              note: 'Dipakai untuk menimpa durasi animasi track.',
            },
          ]}
        />
      </StoryGroup>

      <StoryGroup title="Catatan">
        <Story title="Hal yang perlu diperhatikan" contained={false}>
          <ul className="text-paragraph_black flex flex-col gap-3 p-6 text-base sm:p-8">
            <li>
              Taruh di luar <code className="font-mono">.container</code> supaya baris berjalan
              memenuhi lebar layar.
            </li>
            <li>
              Animasi berhenti total bila <code className="font-mono">prefers-reduced-motion</code>{' '}
              aktif, karena durasi seluruh animasi dipangkas oleh aturan global di globals.css.
            </li>
            <li>
              Jangan menaruh tautan atau tombol di dalamnya — target yang bergerak sulit diklik dan
              tidak bisa dijangkau lewat keyboard dengan nyaman.
            </li>
          </ul>
        </Story>
      </StoryGroup>
    </div>
  )
}
