import { Icon, ownColors, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function TrustBar({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.text)
  if (!items.length) return null
  const marquee = settings.layout === 'marquee'
  const list = (copy: boolean) => (
    <ul aria-hidden={copy || undefined}>
      {items.map((item, index) => {
        const content = (
          <>
            <Icon name={item.icon} />
            <span>{item.text}</span>
          </>
        )
        return (
          <li key={index}>
            {item.link ? (
              <Link href={route(item.link, store)} tabIndex={copy ? -1 : undefined}>
                {content}
              </Link>
            ) : (
              content
            )}
          </li>
        )
      })}
    </ul>
  )

  return (
    <section
      className="trust"
      data-scheme={settings.scheme || 'accent'}
      data-wave={settings.scheme === 'bg' ? undefined : ''}
      data-style={marquee ? 'marquee' : 'row'}
      style={ownColors(settings)}
      aria-label={settings.title || 'Vantagens da loja'}
    >
      <div className="trust-inner">
        {!marquee && settings.title && <p className="trust-title">{settings.title}</p>}
        <div className="trust-track">
          {list(false)}
          {marquee && list(true)}
        </div>
      </div>
    </section>
  )
}
