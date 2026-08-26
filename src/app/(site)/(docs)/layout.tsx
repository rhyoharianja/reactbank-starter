import { DocsSidebar } from '@/components/docs/DocsSidebar'

/**
 * Layout dokumentasi: sidebar tetap di kiri, isi di kanan. Header dan footer
 * situs tetap datang dari root layout, jadi dokumentasi memakai kerangka yang
 * sama dengan halaman produk.
 */
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container py-10 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <DocsSidebar />
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  )
}
