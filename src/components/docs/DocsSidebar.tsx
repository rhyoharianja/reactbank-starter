'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { storyCategories, storyEntries } from '@/components/docs/registry'
import { cn } from '@/lib/utils'

const foundationLinks = [
  { label: 'Ikhtisar', href: '/design-system' },
  { label: 'Warna', href: '/design-system#warna' },
  { label: 'Tipografi', href: '/design-system#tipografi' },
  { label: 'Spacing & ritme', href: '/design-system#spacing' },
  { label: 'Radius & elevasi', href: '/design-system#radius' },
  { label: 'Gerak', href: '/design-system#gerak' },
  { label: 'Utility class', href: '/design-system#utility' },
]

export function DocsSidebar() {
  const pathname = usePathname()

  return (
    <nav aria-label="Navigasi dokumentasi" className="lg:sticky lg:top-28 lg:self-start">
      <details className="lg:hidden" open={false}>
        <summary className="border-border text-title_black flex cursor-pointer items-center justify-between rounded-[100px] border bg-white px-5 py-3 text-base font-semibold">
          Daftar isi
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </summary>
        <div className="mt-4">
          <SidebarContent pathname={pathname} />
        </div>
      </details>

      <div className="hidden lg:block">
        <SidebarContent pathname={pathname} />
      </div>
    </nav>
  )
}

function SidebarContent({ pathname }: { pathname: string }) {
  return (
    <div className="flex flex-col gap-8">
      <Group title="Design system">
        {foundationLinks.map((link) => (
          <Item
            key={link.href}
            href={link.href}
            label={link.label}
            active={pathname === '/design-system' && link.href === '/design-system'}
          />
        ))}
      </Group>

      <Group title="Storybook">
        <Item href="/storybook" label="Semua komponen" active={pathname === '/storybook'} />
      </Group>

      {storyCategories.map((category) => {
        const entries = storyEntries.filter((entry) => entry.category === category)
        if (entries.length === 0) return null

        return (
          <Group key={category} title={category}>
            {entries.map((entry) => (
              <Item
                key={entry.slug}
                href={`/storybook/${entry.slug}`}
                label={entry.name}
                active={pathname === `/storybook/${entry.slug}`}
              />
            ))}
          </Group>
        )
      })}
    </div>
  )
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-paragraph_black text-xs font-semibold tracking-[0.12em] uppercase">
        {title}
      </h2>
      <ul className="border-border flex flex-col border-l">{children}</ul>
    </div>
  )
}

function Item({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <li>
      <Link
        href={href}
        aria-current={active ? 'page' : undefined}
        className={cn(
          '-ml-px block border-l py-2 pl-4 text-base transition-colors',
          active
            ? 'border-primary text-title_black font-semibold'
            : 'text-paragraph_black hover:text-title_black hover:border-primary/50 border-transparent',
        )}
      >
        {label}
      </Link>
    </li>
  )
}
