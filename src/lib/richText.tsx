import Link from 'next/link'
import type { ReactNode } from 'react'

/**
 * Penyaji Lexical (rich text Payload) menjadi React.
 *
 * Ditulis sendiri, tidak memakai `@payloadcms/richtext-lexical/react`. Frontend
 * ini deploy TERPISAH di domain lain dan tidak memuat Payload sama sekali;
 * menariknya masuk hanya demi merender artikel berarti membawa seluruh rantai
 * paket editor ke bundel yang tidak pernah menyunting apa pun.
 *
 * Yang dikenali hanya node yang benar-benar dipakai penulisan artikel. Node
 * lain DILEWATI, bukan dijadikan error: editor bisa menyisipkan apa saja, dan
 * satu node tak dikenal tidak boleh menjatuhkan seluruh halaman.
 */

/** Bit format teks Lexical. Nilainya bitmask, jadi satu teks bisa banyak gaya. */
const BOLD = 1
const ITALIC = 1 << 1
const STRIKETHROUGH = 1 << 2
const UNDERLINE = 1 << 3
const CODE = 1 << 4

type LexicalNode = {
  children?: LexicalNode[]
  fields?: { newTab?: boolean; url?: string }
  format?: number | string
  listType?: string
  tag?: string
  text?: string
  type?: string
}

export type LexicalRoot = { root?: LexicalNode }

/** Membungkus teks sesuai bitmask format. */
const styled = (text: string, format: number, key: string): ReactNode => {
  let node: ReactNode = text
  if (format & CODE) {
    node = (
      <code className="bg-background rounded px-1.5 py-0.5 font-mono text-[0.9em]">{node}</code>
    )
  }
  if (format & STRIKETHROUGH) {
    node = <s>{node}</s>
  }
  if (format & UNDERLINE) {
    node = <u>{node}</u>
  }
  if (format & ITALIC) {
    node = <em>{node}</em>
  }
  if (format & BOLD) {
    node = <strong>{node}</strong>
  }
  return <span key={key}>{node}</span>
}

const HEADING_CLASS: Record<string, string> = {
  h1: 'text-3xl font-bold sm:text-4xl',
  h2: 'text-2xl font-bold',
  h3: 'text-xl font-semibold',
  h4: 'text-lg font-semibold',
  h5: 'text-base font-semibold',
  h6: 'text-base font-semibold',
}

const renderChildren = (nodes: LexicalNode[] | undefined, path: string): ReactNode =>
  (nodes ?? []).map((node, i) => renderNode(node, `${path}.${i}`))

const renderNode = (node: LexicalNode, key: string): ReactNode => {
  switch (node.type) {
    case 'heading': {
      const tag = node.tag && HEADING_CLASS[node.tag] ? node.tag : 'h2'
      const Tag = tag as 'h2'
      return (
        <Tag className={HEADING_CLASS[tag]} key={key}>
          {renderChildren(node.children, key)}
        </Tag>
      )
    }

    case 'horizontalrule':
      return <hr className="border-border" key={key} />

    case 'linebreak':
      return <br key={key} />

    case 'link': {
      const url = node.fields?.url ?? '#'
      const external = /^https?:\/\//.test(url)
      // Tautan luar memakai `<a>`, bukan `<Link>`: prefetch Next terhadap
      // domain lain tidak ada gunanya dan hanya menambah permintaan.
      return external ? (
        <a
          className="text-secondary font-medium hover:underline"
          href={url}
          key={key}
          rel="noopener noreferrer"
          target={node.fields?.newTab ? '_blank' : undefined}
        >
          {renderChildren(node.children, key)}
        </a>
      ) : (
        <Link className="text-secondary font-medium hover:underline" href={url} key={key}>
          {renderChildren(node.children, key)}
        </Link>
      )
    }

    case 'list': {
      const ordered = node.listType === 'number'
      const Tag = ordered ? 'ol' : 'ul'
      return (
        <Tag
          className={`flex flex-col gap-2 pl-6 ${ordered ? 'list-decimal' : 'list-disc'}`}
          key={key}
        >
          {renderChildren(node.children, key)}
        </Tag>
      )
    }

    case 'listitem':
      return (
        <li className="text-base leading-relaxed" key={key}>
          {renderChildren(node.children, key)}
        </li>
      )

    case 'paragraph': {
      const children = renderChildren(node.children, key)
      // Paragraf kosong dipakai Lexical sebagai jarak; merendernya menghasilkan
      // `<p>` kosong yang tetap memakan tinggi baris.
      if (!node.children?.length) {
        return null
      }
      return (
        <p className="text-base leading-relaxed" key={key}>
          {children}
        </p>
      )
    }

    case 'quote':
      return (
        <blockquote
          className="border-primary text-title_black border-l-4 pl-6 text-lg italic"
          key={key}
        >
          {renderChildren(node.children, key)}
        </blockquote>
      )

    case 'text':
      return styled(node.text ?? '', typeof node.format === 'number' ? node.format : 0, key)

    default:
      // Node tak dikenal: anaknya tetap dirender kalau ada, supaya teks di
      // dalamnya tidak ikut hilang bersama pembungkusnya.
      return node.children?.length ? renderChildren(node.children, key) : null
  }
}

/**
 * Merender isi rich text. Mengembalikan `null` bila kosong, supaya pemanggil
 * bisa memilih menampilkan sesuatu yang lain alih-alih ruang kosong.
 */
export const RichText = ({ value }: { value: unknown }): ReactNode => {
  const root = (value as LexicalRoot | undefined)?.root
  if (!root?.children?.length) {
    return null
  }
  return <>{renderChildren(root.children, 'rt')}</>
}
