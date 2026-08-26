import type { Metadata } from 'next'
import Link from 'next/link'

import { AuthShell } from '@/components/sections/AuthShell'
import { Button } from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Form'

export const metadata: Metadata = {
  title: 'Reset Kata Sandi',
  description: 'Atur ulang kata sandi akun ReactBank Anda.',
}

export default function PasswordPage() {
  return (
    <AuthShell
      title="Atur ulang kata sandi"
      description="Masukkan email terdaftar. Kami kirim tautan reset yang berlaku 30 menit."
      footer={
        <>
          Ingat kata sandinya?{' '}
          <Link href="/sign-in" className="text-secondary font-semibold hover:underline">
            Kembali ke halaman masuk
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-5">
        <Field label="Email" htmlFor="reset-email">
          <Input id="reset-email" name="email" type="email" autoComplete="email" required />
        </Field>
        <Button type="submit" variant="secondary" className="w-full">
          Kirim Tautan Reset
        </Button>
      </form>
    </AuthShell>
  )
}
