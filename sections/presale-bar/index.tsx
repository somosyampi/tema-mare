import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import { ownColors, route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function PresaleBar({ settings, store }: Props) {
  if (!settings.title && !settings.text) return null
  const countdown = settings.countdown !== false && (settings.mode !== 'date' || settings.ends_at)

  return (
    <section
      className="presale"
      data-scheme={settings.scheme || 'accent'}
      data-wave={settings.scheme === 'bg' || settings.layout === 'card' ? undefined : ''}
      data-layout={settings.layout || 'bar'}
      style={ownColors(settings)}
      aria-label={settings.title || 'Pré-venda'}
    >
      <div className="presale-inner wrap">
        <p className="presale-text">
          {settings.badge && <span className="presale-badge">{settings.badge}</span>}
          {settings.title && <strong>{settings.title}</strong>}
          {settings.text && <span>{settings.text}</span>}
        </p>
        {countdown && <LandingCountdown settings={{ mode: settings.mode, ends_at: settings.ends_at, title: settings.countdown_title, ended: 'text', ended_text: settings.ended_text }} />}
        {settings.cta_label && (
          <Link href={route(settings.cta_link, store)} className="button">
            {settings.cta_label}
          </Link>
        )}
      </div>
    </section>
  )
}
