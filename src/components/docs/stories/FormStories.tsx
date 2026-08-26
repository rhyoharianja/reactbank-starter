'use client'

import { useState } from 'react'

import { PropsTable, Row, Story, StoryGroup } from '@/components/docs/Story'
import { Button } from '@/components/ui/Button'
import {
  Checkbox,
  Field,
  FieldRow,
  FormActions,
  Input,
  PasswordField,
  Select,
  Textarea,
  Toggle,
  UploadCard,
} from '@/components/ui/Form'

export function FormStories() {
  const [file, setFile] = useState<string | undefined>()

  return (
    <div className="flex flex-col gap-16">
      <StoryGroup
        title="Kontrol dasar"
        description="Input, Textarea, dan Select berbagi satu class dasar: tinggi 50 px (58 px dari md), radius pill, padding kiri-kanan 20 px. Textarea menimpa radius jadi 16 px."
      >
        <Story
          title="Rona terang"
          code={`<Field label="Email" htmlFor="email">
  <Input id="email" name="email" type="email" placeholder="nama@domain.com" />
</Field>`}
        >
          <div className="flex max-w-xl flex-col gap-6">
            <Field label="Email" htmlFor="ds-email">
              <Input id="ds-email" type="email" placeholder="nama@domain.com" />
            </Field>
            <Field label="Jenis pinjaman" htmlFor="ds-select">
              <Select id="ds-select" defaultValue="modal-kerja">
                <option value="modal-kerja">Modal kerja</option>
                <option value="investasi">Investasi usaha</option>
              </Select>
            </Field>
            <Field
              label="Tujuan penggunaan dana"
              htmlFor="ds-textarea"
              hint="Keterangan bantu muncul di bawah kontrol."
            >
              <Textarea id="ds-textarea" rows={4} placeholder="Ceritakan singkat…" />
            </Field>
          </div>
        </Story>

        <Story
          title="Rona gelap"
          description='tone="dark" memakai latar putih 10%, backdrop-blur, dan garis primary. Wajib dipakai di atas background secondary.'
          tone="dark"
          code={`<Field label="Jumlah" htmlFor="amount" tone="dark">
  <Input id="amount" tone="dark" type="number" />
</Field>`}
        >
          <div className="flex max-w-xl flex-col gap-6">
            <Field label="Jumlah" htmlFor="ds-amount" tone="dark">
              <Input id="ds-amount" tone="dark" type="number" defaultValue={1000} />
            </Field>
            <Field label="Mata uang" htmlFor="ds-currency" tone="dark">
              <Select id="ds-currency" tone="dark" defaultValue="USD">
                <option value="USD">USD</option>
                <option value="IDR">IDR</option>
              </Select>
            </Field>
          </div>
        </Story>

        <Story
          title="Kontrol dengan tombol menempel"
          description="Pola yang dipakai di hero dan footer: Input diberi padding kanan, tombol diposisikan absolut."
          tone="dark"
          code={`<form className="relative w-full max-w-92.5">
  <Input id="hero-email" tone="dark" type="email" className="pr-40" />
  <button className="button-base button-primary absolute! top-1.25 right-1.25 h-10 md:h-12">
    Mulai Sekarang
  </button>
</form>`}
        >
          <form className="relative w-full max-w-92.5">
            <label htmlFor="ds-inline" className="sr-only">
              Alamat email
            </label>
            <Input
              id="ds-inline"
              tone="dark"
              type="email"
              placeholder="Masukkan email Anda"
              className="pr-40"
            />
            <button
              type="button"
              className="button-base button-primary absolute! top-1.25 right-1.25 h-10 md:h-12"
            >
              Mulai Sekarang
            </button>
          </form>
        </Story>
      </StoryGroup>

      <StoryGroup title="Kata sandi">
        <Story
          title="PasswordField"
          description="Menyembunyikan isi secara bawaan; tombol mata mengubah type menjadi text dan memperbarui aria-pressed."
          code={`<PasswordField id="password" label="Kata sandi" required />
<PasswordField
  id="new-password"
  label="Kata sandi baru"
  hint="Minimal 12 karakter."
  autoComplete="new-password"
  minLength={12}
/>`}
        >
          <div className="flex max-w-xl flex-col gap-6">
            <PasswordField id="ds-password" label="Kata sandi" />
            <PasswordField
              id="ds-password-new"
              label="Kata sandi baru"
              hint="Minimal 12 karakter, gabungkan huruf, angka, dan simbol."
              autoComplete="new-password"
              minLength={12}
            />
          </div>
        </Story>
      </StoryGroup>

      <StoryGroup
        title="Pilihan boolean"
        description="Toggle untuk preferensi yang langsung berlaku; Checkbox untuk persetujuan yang menyertai pengiriman formulir."
      >
        <Story
          title="Toggle"
          code={`<Toggle id="remember" name="remember" label="Ingat saya" />
<Toggle id="updates" name="updates" label="Kirimi saya pembaruan" defaultChecked />`}
        >
          <div className="flex flex-col gap-4">
            <Toggle id="ds-toggle-1" label="Ingat saya" />
            <Toggle id="ds-toggle-2" label="Kirimi saya pembaruan status" defaultChecked />
            <Toggle id="ds-toggle-3" label="Nonaktif" disabled />
          </div>
        </Story>

        <Story
          title="Checkbox"
          description="Label menerima ReactNode supaya bisa memuat tautan ke syarat dan ketentuan."
          code={`<Checkbox
  id="terms"
  name="terms"
  required
  label="Saya menyetujui syarat layanan dan kebijakan privasi."
/>`}
        >
          <div className="flex max-w-xl flex-col gap-4">
            <Checkbox
              id="ds-check-1"
              label="Saya menyetujui syarat layanan dan kebijakan privasi."
            />
            <Checkbox
              id="ds-check-2"
              defaultChecked
              label="Izinkan pemeriksaan data kredit untuk menilai pengajuan saya."
            />
          </div>
        </Story>
      </StoryGroup>

      <StoryGroup title="Unggah berkas">
        <Story
          title="UploadCard"
          description="Garis putus-putus berubah jadi aksen primary setelah berkas dipilih, dan namanya menggantikan keterangan bantu. Input file-nya sr-only, jadi seluruh kartu bisa diklik."
          code={`const [file, setFile] = useState<string>()

<UploadCard
  id="upload-ktp"
  label="KTP"
  fileName={file}
  onSelect={setFile}
/>`}
        >
          <FieldRow className="max-w-2xl">
            <UploadCard id="ds-upload-1" label="KTP" fileName={file} onSelect={setFile} />
            <UploadCard
              id="ds-upload-2"
              label="Sudah terisi"
              fileName="rekening-koran-2026.pdf"
              onSelect={() => {}}
            />
          </FieldRow>
        </Story>
      </StoryGroup>

      <StoryGroup
        title="Tata letak"
        description="FieldRow dan FormActions menjaga jarak antar-field dan kaki formulir tetap sama di semua halaman."
      >
        <Story
          title="Formulir utuh"
          code={`<form>
  <FieldRow>
    <Field label="Nama" htmlFor="name"><Input id="name" /></Field>
    <Field label="Email" htmlFor="email"><Input id="email" type="email" /></Field>
  </FieldRow>

  <FormActions className="mt-8">
    <Button variant="outline-dark">Kembali</Button>
    <Button variant="primary">Lanjut</Button>
  </FormActions>
</form>`}
        >
          <form className="max-w-2xl">
            <FieldRow>
              <Field label="Nama lengkap" htmlFor="ds-name">
                <Input id="ds-name" autoComplete="name" />
              </Field>
              <Field label="Email" htmlFor="ds-email-2">
                <Input id="ds-email-2" type="email" autoComplete="email" />
              </Field>
            </FieldRow>
            <FormActions className="mt-8">
              <Button type="button" variant="outline-dark">
                Kembali
              </Button>
              <Button type="button" variant="primary">
                Lanjut
              </Button>
            </FormActions>
          </form>
        </Story>
      </StoryGroup>

      <StoryGroup title="Properti">
        <PropsTable
          rows={[
            {
              name: 'tone',
              type: "'light' | 'dark'",
              def: "'light'",
              note: 'Ada di semua kontrol; dark untuk latar secondary.',
            },
            {
              name: 'Field.label',
              type: 'string',
              note: 'Wajib. Dipasangkan ke kontrol lewat htmlFor.',
            },
            { name: 'Field.hint', type: 'string', note: 'Keterangan bantu di bawah kontrol.' },
            {
              name: 'Checkbox.label',
              type: 'ReactNode',
              note: 'Boleh memuat elemen, mis. tautan.',
            },
            {
              name: 'UploadCard.onSelect',
              type: '(name: string) => void',
              note: 'Dipanggil dengan nama berkas yang dipilih.',
            },
            {
              name: 'UploadCard.accept',
              type: 'string',
              def: "'.pdf,.jpg,.jpeg,.png'",
              note: 'Filter tipe berkas.',
            },
          ]}
        />
      </StoryGroup>

      <StoryGroup title="Catatan aksesibilitas">
        <Story title="Yang sudah ditangani komponen" contained={false}>
          <ul className="text-paragraph_black flex flex-col gap-3 p-6 text-base sm:p-8">
            <li>
              <strong className="text-title_black">Setiap kontrol punya label.</strong> Field
              memasangkan <code className="font-mono">label htmlFor</code> ke id kontrol. Untuk
              kontrol tanpa label tampak (mis. kolom email di hero), pakai label{' '}
              <code className="font-mono">sr-only</code>.
            </li>
            <li>
              <strong className="text-title_black">Tombol mata mengumumkan status.</strong>{' '}
              PasswordField memakai <code className="font-mono">aria-pressed</code> dan aria-label
              yang berubah.
            </li>
            <li>
              <strong className="text-title_black">Fokus selalu terlihat.</strong> Ring fokus global
              memakai warna primary dengan offset 2 px, termasuk pada toggle.
            </li>
            <li>
              <strong className="text-title_black">Hasil dinamis diumumkan.</strong> Panel hasil
              simulasi kelayakan memakai{' '}
              <code className="font-mono">aria-live=&quot;polite&quot;</code>.
            </li>
          </ul>
        </Story>
      </StoryGroup>
    </div>
  )
}
