import type { CSSProperties } from 'react'
import { Icon, payment, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Announcement({ settings, store, model }: Props) {
  if (settings.only_home && model.page !== 'home') return null
  const own = (settings.items as Settings[]).filter((item) => item.text)
  const { pix, parcels } = payment(store)
  const items = own.length ? own : [pix ? { text: `${pix}% off no Pix` } : null, parcels > 1 ? { text: `Até ${parcels}x sem juros` } : null].filter(Boolean) as Settings[]
  if (!items.length) return null
  const marquee = settings.style === 'marquee' && items.length > 1
  const colors = { '--bar-bg': settings.background ?? undefined, '--bar-fg': settings.color ?? undefined } as CSSProperties
  // A segunda cópia emenda o fim da faixa no começo; quem ouve a página só ouve a primeira.
  const list = (copy: boolean) => (
    <ul aria-hidden={copy || undefined}>
      {items.map((item, index) => (
        <li key={index}>
          <Icon name="sun" />
          {item.link ? (
            <Link href={route(item.link, store)} tabIndex={copy ? -1 : undefined}>
              {item.text}
            </Link>
          ) : (
            item.text
          )}
        </li>
      ))}
    </ul>
  )

  return (
    <aside className="announcement" data-style={marquee ? 'marquee' : 'static'} style={colors} aria-label="Avisos da loja">
      <div className="announcement-track">
        {list(false)}
        {marquee && list(true)}
      </div>
    </aside>
  )
}
