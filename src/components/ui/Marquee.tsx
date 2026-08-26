import { cn } from '../../lib/utils'

/**
 * Baris berjalan tanpa JavaScript: daftar item digandakan dua kali lalu
 * di-translate -50%, sehingga loop-nya mulus.
 */
export function Marquee({
  items,
  tone = 'dark',
  className,
}: {
  items: string[]
  tone?: 'light' | 'dark'
  className?: string
}) {
  const doubled = [...items, ...items]

  return (
    <div
      className={cn(
        'group relative overflow-hidden',
        '[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]',
        className,
      )}
    >
      <ul className="marquee-track gap-3 group-hover:[animation-play-state:paused]">
        {doubled.map((item, index) => (
          <li
            key={`${item}-${index}`}
            aria-hidden={index >= items.length}
            className={cn(
              'flex h-14 items-center rounded-[100px] border px-7 text-base font-semibold whitespace-nowrap',
              tone === 'dark'
                ? 'border-white/10 bg-white/5 text-paragraph_white'
                : 'border-border bg-white text-paragraph_black',
            )}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
