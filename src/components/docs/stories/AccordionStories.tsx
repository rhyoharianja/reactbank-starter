import { PropsTable, Story, StoryGroup } from '@/components/docs/Story'
import { Accordion } from '@/components/ui/Accordion'
import { faqs } from '@/lib/content'

const faqItems = faqs.slice(0, 3).map((faq) => ({ title: faq.question, content: faq.answer }))

const numberedItems = [
  {
    number: '01',
    title: 'Panduan kredit yang transparan',
    content:
      'Estimasi angsuran, rincian bunga, dan syarat pembiayaan tampil sebelum Anda melanjutkan.',
  },
  {
    number: '02',
    title: 'Keputusan dalam dua hari kerja',
    content: 'Penilaian berjalan otomatis atas data arus kas yang Anda izinkan.',
  },
  {
    number: '03',
    title: 'Struktur pembayaran yang fleksibel',
    content: 'Ubah tanggal jatuh tempo atau lakukan pelunasan sebagian langsung dari aplikasi.',
  },
]

export function AccordionStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Varian faq"
        description="Kartu ber-border dengan ikon bulat primary. Satu panel terbuka pada satu waktu; menekan panel yang sedang terbuka akan menutupnya."
      >
        <Story
          title="Di latar terang"
          code={`<Accordion
  items={faqs.map((faq) => ({ title: faq.question, content: faq.answer }))}
/>`}
        >
          <Accordion items={faqItems} />
        </Story>

        <Story title="Di latar gelap" tone="dark" code={`<Accordion items={items} tone="dark" />`}>
          <Accordion items={faqItems} tone="dark" />
        </Story>

        <Story
          title="Semua tertutup saat awal"
          description="defaultOpen={-1} berguna bila daftarnya panjang dan tidak ada jawaban yang perlu ditonjolkan."
          code={`<Accordion items={items} defaultOpen={-1} />`}
        >
          <Accordion items={faqItems} defaultOpen={-1} />
        </Story>
      </StoryGroup>

      <StoryGroup
        title="Varian numbered"
        description="Nomor besar di kiri yang berubah warna saat aktif, judul lebih besar, dan pemisah berupa garis bawah. Dipakai untuk daftar keunggulan dan penghargaan."
      >
        <Story
          title="Bernomor"
          code={`<Accordion
  variant="numbered"
  items={[{ number: '01', title: '…', content: '…' }]}
/>`}
        >
          <Accordion variant="numbered" items={numberedItems} />
        </Story>

        <Story
          title="Nomor otomatis"
          description="Bila `number` tidak diisi, komponen memakai indeks yang di-pad jadi dua digit."
          tone="dark"
          code={`<Accordion
  variant="numbered"
  tone="dark"
  items={items.map(({ title, content }) => ({ title, content }))}
/>`}
        >
          <Accordion
            variant="numbered"
            tone="dark"
            items={numberedItems.map(({ title, content }) => ({ title, content }))}
          />
        </Story>
      </StoryGroup>

      <StoryGroup title="Properti">
        <PropsTable
          rows={[
            {
              name: 'items',
              type: '{ title, content, number? }[]',
              note: 'Wajib. content berupa string.',
            },
            {
              name: 'variant',
              type: "'faq' | 'numbered'",
              def: "'faq'",
              note: 'Menentukan gaya kartu dan ikon.',
            },
            {
              name: 'defaultOpen',
              type: 'number',
              def: '0',
              note: 'Indeks yang terbuka saat pertama render; -1 berarti semua tertutup.',
            },
            {
              name: 'tone',
              type: "'light' | 'dark'",
              def: "'light'",
              note: 'Menyesuaikan garis, latar, dan warna teks.',
            },
          ]}
        />
      </StoryGroup>

      <StoryGroup title="Catatan aksesibilitas">
        <Story title="Pola disclosure" contained={false}>
          <ul className="text-paragraph_black flex flex-col gap-3 p-6 text-base sm:p-8">
            <li>
              Tombol pemicu memakai <code className="font-mono">aria-expanded</code> dan{' '}
              <code className="font-mono">aria-controls</code> yang menunjuk id panel.
            </li>
            <li>
              Panel memakai <code className="font-mono">role=&quot;region&quot;</code> +{' '}
              <code className="font-mono">aria-labelledby</code> ke tombolnya.
            </li>
            <li>
              Panel tertutup memakai atribut <code className="font-mono">hidden</code>, bukan
              sekadar tinggi nol — isinya benar-benar keluar dari urutan baca dan urutan tab.
            </li>
            <li>
              Judul dibungkus <code className="font-mono">&lt;h3&gt;</code> agar daftar tetap punya
              struktur heading.
            </li>
          </ul>
        </Story>
      </StoryGroup>
    </div>
  )
}
