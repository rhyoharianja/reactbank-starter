import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

import { cn } from '../../lib/utils'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'solid-black'
  | 'solid-white'
  | 'outline-primary'
  | 'outline-white'
  | 'outline-dark'

const variantClass: Record<ButtonVariant, string> = {
  primary: 'button-primary',
  secondary: 'button-secondary',
  'solid-black': 'button-solid-black',
  'solid-white': 'button-solid-white',
  'outline-primary': 'button-outline-primary',
  'outline-white': 'button-outline-white',
  'outline-dark': 'button-outline-dark',
}

type BaseProps = {
  variant?: ButtonVariant
  className?: string
  children: ReactNode
}

type ButtonAsLink = BaseProps & { href: string } & Omit<
    ComponentProps<typeof Link>,
    'href' | 'className' | 'children'
  >

type ButtonAsButton = BaseProps & { href?: undefined } & Omit<
    ComponentProps<'button'>,
    'className' | 'children'
  >

/**
 * Tombol pill dengan efek isi-dari-bawah. `href` membuatnya render sebagai
 * <Link>; tanpa `href` ia jadi <button>.
 */
export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = 'primary', className, children } = props
  const classes = cn('button-base', variantClass[variant], className)

  if (props.href !== undefined) {
    const { variant: _v, className: _c, children: _ch, ...rest } = props
    return (
      <Link className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  const { variant: _v, className: _c, children: _ch, href: _h, ...rest } = props
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  )
}
