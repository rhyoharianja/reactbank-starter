import type { Metadata } from 'next'
import Link from 'next/link'

import { AuthShell } from '@/components/sections/AuthShell'
import { Button } from '@/components/ui/Button'
import { Checkbox, Field, Input, PasswordField } from '@/components/ui/Form'

export const metadata: Metadata = {
  title: 'Daftar',
  description: 'Buat akun ReactBank dalam beberapa menit.',
}

export default function SignUpPage() {
  return (
    <AuthShell
      title="Buat akun ReactBank"
      description="Verifikasi identitas berjalan digital. Rekening biasanya aktif dalam 15 menit."
      footer={
        <>
          Sudah punya akun?{' '}
          <Link href="/sign-in" className="text-secondary font-semibold hover:underline">
            Masuk di sini
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-5">
        <Field label="Nama lengkap" htmlFor="signup-name">
          <Input id="signup-name" name="name" autoComplete="name" required />
        </Field>
        <Field label="Email" htmlFor="signup-email">
          <Input id="signup-email" name="email" type="email" autoComplete="email" required />
        </Field>
        <Field label="Nomor telepon" htmlFor="signup-phone">
          <Input id="signup-phone" name="phone" type="tel" autoComplete="tel" required />
        </Field>
        <PasswordField
          id="signup-password"
          label="Kata sandi"
          hint="Minimal 12 karakter, gabungkan huruf, angka, dan simbol."
          autoComplete="new-password"
          minLength={12}
          required
        />

        <Checkbox
          id="signup-terms"
          name="terms"
          required
          label="Saya menyetujui syarat layanan dan kebijakan privasi ReactBank."
        />

        <Button type="submit" variant="secondary" className="w-full">
          Daftar
        </Button>
      </form>
    </AuthShell>
  )
}
