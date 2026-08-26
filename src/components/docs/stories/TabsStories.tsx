import { PropsTable, Story, StoryGroup } from '@/components/docs/Story'
import { Card } from '@/components/ui/Card'
import { Tabs } from '@/components/ui/Tabs'

const panel = (text: string) => (
  <Card>
    <p className="text-paragraph_black text-base">{text}</p>
  </Card>
)

export function TabsStories() {
  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Varian pill"
        description="Nav berbentuk kapsul di dalam track ber-border. Tab aktif berlatar title_black. Di layar kecil track-nya bisa digeser horizontal."
      >
        <Story
          title="Nav kapsul"
          code={`<Tabs
  label="Jenis kalkulator"
  tabs={[
    { label: 'Angsuran kredit', content: <LoanCalculatorPanel /> },
    { label: 'Konversi valuta', content: <FxRates tone="dark" /> },
  ]}
/>`}
        >
          <Tabs
            label="Contoh tab kapsul"
            tabs={[
              { label: 'Angsuran kredit', content: panel('Panel pertama: kalkulator angsuran.') },
              { label: 'Konversi valuta', content: panel('Panel kedua: konverter mata uang.') },
              { label: 'Perbandingan produk', content: panel('Panel ketiga: tabel perbandingan.') },
            ]}
          />
        </Story>

        <Story
          title="Di latar gelap"
          description="Track-nya transparan di mobile, jadi varian ini tetap terbaca di atas background secondary."
          tone="dark"
          code={`<Section tone="dark">
  <Tabs label="…" tabs={tabs} />
</Section>`}
        >
          <Tabs
            label="Contoh tab kapsul gelap"
            tabs={[
              { label: 'Personal', content: panel('Paket Personal.') },
              { label: 'Business', content: panel('Paket Business.') },
              { label: 'Enterprise', content: panel('Paket Enterprise.') },
            ]}
          />
        </Story>
      </StoryGroup>

      <StoryGroup
        title="Varian card"
        description="Tombol selebar kolom grid — cocok bila label panjang. Tab aktif berlatar secondary."
      >
        <Story
          title="Nav kartu"
          code={`<Tabs
  variant="card"
  label="Profil pemohon"
  tabs={documentGroups.map((group) => ({
    label: group.label,
    content: <DocumentList items={group.items} />,
  }))}
/>`}
        >
          <Tabs
            variant="card"
            label="Contoh tab kartu"
            tabs={[
              { label: 'Karyawan tetap', content: panel('Dokumen untuk karyawan tetap.') },
              { label: 'Wirausaha', content: panel('Dokumen untuk wirausaha.') },
              { label: 'Pekerja lepas', content: panel('Dokumen untuk pekerja lepas.') },
              { label: 'Semua pemohon', content: panel('Dokumen wajib semua pemohon.') },
            ]}
          />
        </Story>
      </StoryGroup>

      <StoryGroup title="Properti">
        <PropsTable
          rows={[
            {
              name: 'tabs',
              type: '{ label: string; content: ReactNode }[]',
              note: 'Wajib. Panel hanya dirender saat tabnya aktif.',
            },
            { name: 'label', type: 'string', note: 'Wajib. Menjadi aria-label pada tablist.' },
            { name: 'variant', type: "'pill' | 'card'", def: "'pill'", note: 'Gaya nav.' },
          ]}
        />
      </StoryGroup>

      <StoryGroup title="Catatan aksesibilitas">
        <Story title="Pola tablist WAI-ARIA" contained={false}>
          <ul className="text-paragraph_black flex flex-col gap-3 p-6 text-base sm:p-8">
            <li>
              Nav memakai <code className="font-mono">role=&quot;tablist&quot;</code>, tombol
              memakai <code className="font-mono">role=&quot;tab&quot;</code> +{' '}
              <code className="font-mono">aria-selected</code>, panel memakai{' '}
              <code className="font-mono">role=&quot;tabpanel&quot;</code>.
            </li>
            <li>
              Hanya tab aktif yang <code className="font-mono">tabIndex=0</code> (roving tabindex),
              sehingga Tab tidak melewati semua tab satu per satu.
            </li>
            <li>Panah kiri/kanan memindah tab dan berputar di ujungnya.</li>
            <li>
              Panel tak aktif memakai <code className="font-mono">hidden</code> dan isinya tidak
              dirender — hindari menaruh state penting di dalam panel.
            </li>
          </ul>
        </Story>
      </StoryGroup>
    </div>
  )
}
