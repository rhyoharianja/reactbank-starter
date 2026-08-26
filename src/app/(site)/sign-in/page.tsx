import type { Metadata } from 'next'
import Link from 'next/link'

import { AuthShell } from '@/components/sections/AuthShell'
import { Button } from '@/components/ui/Button'
import { Field, Input, PasswordField, Toggle } from '@/components/ui/Form'

export const metadata: Metadata = {
  title: 'Masuk',
  description: 'Masuk ke akun ReactBank Anda dengan aman.',
}

export default function SignInPage() {
  return (
    <AuthShell
      title="Masuk ke akun Anda"
      description="Gunakan email terdaftar. Perangkat baru akan diminta verifikasi dua faktor."
      footer={
        <>
          Belum punya akun?{' '}
          <Link href="/sign-up" className="text-secondary font-semibold hover:underline">
            Daftar sekarang
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-5">
        <Field label="Email" htmlFor="signin-email">
          <Input id="signin-email" name="email" type="email" autoComplete="email" required />
        </Field>
        <PasswordField id="signin-password" label="Kata sandi" required />

        <div className="flex items-center justify-between gap-4">
          <Toggle id="signin-remember" name="remember" label="Ingat saya" />
          <Link href="/password" className="text-secondary text-base font-medium hover:underline">
            Lupa kata sandi?
          </Link>
        </div>

        <Button type="submit" variant="secondary" className="w-full">
          Masuk
        </Button>
      </form>
    </AuthShell>
  )
}
