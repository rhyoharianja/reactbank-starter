import { PropsTable, Story, StoryGroup } from '@/components/docs/Story'
import { VideoPopup } from '@/components/ui/VideoPopup'

export function VideoPopupStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Thumbnail + modal"
        description="Tombol play membuka <dialog> lewat showModal(), jadi fokus terkurung di dalam modal dan tombol Esc bekerja tanpa kode tambahan."
      >
        <Story
          title="Dengan keterangan"
          code={`<VideoPopup
  title="Tur platform ReactBank"
  caption="Demo platform — 4 menit"
/>`}
        >
          <div className="max-w-2xl">
            <VideoPopup title="Tur platform ReactBank" caption="Demo platform — 4 menit" />
          </div>
        </Story>

        <Story
          title="Tanpa keterangan"
          description="Tombol play membesar halus saat kartunya di-hover."
          code={`<VideoPopup title="Cara mengajukan pinjaman" />`}
        >
          <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
            <VideoPopup title="Cara mengajukan pinjaman" />
            <VideoPopup title="Rekonsiliasi otomatis" caption="Untuk tim finance" />
          </div>
        </Story>
      </StoryGroup>

      <StoryGroup title="Properti">
        <PropsTable
          rows={[
            {
              name: 'title',
              type: 'string',
              note: 'Wajib. Dipakai di aria-label tombol play dan judul modal.',
            },
            { name: 'caption', type: 'string', note: 'Teks yang tampil di sudut bawah thumbnail.' },
            { name: 'className', type: 'string', note: 'Ditambahkan pada pembungkus thumbnail.' },
          ]}
        />
      </StoryGroup>

      <StoryGroup title="Catatan">
        <Story title="Sebelum dipakai di produksi" contained={false}>
          <ul className="text-paragraph_black flex flex-col gap-3 p-6 text-base sm:p-8">
            <li>
              <strong className="text-title_black">Pemutar video masih placeholder.</strong> Isi
              bagian dalam modal dengan embed penyedia video Anda; hentikan pemutaran saat modal
              ditutup agar audio tidak berlanjut.
            </li>
            <li>
              Thumbnail saat ini berupa gradien CSS. Bila memakai gambar asli, pakai{' '}
              <code className="font-mono">next/image</code> dengan{' '}
              <code className="font-mono">fill</code> plus{' '}
              <code className="font-mono">object-cover</code>.
            </li>
            <li>
              Klik pada area backdrop menutup modal; ini ditangani dengan membandingkan{' '}
              <code className="font-mono">event.target</code> dengan elemen dialog-nya.
            </li>
          </ul>
        </Story>
      </StoryGroup>
    </div>
  )
}
