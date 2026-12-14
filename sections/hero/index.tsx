import { youtubeId } from '@useyampi/store-components/lib/format'
import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Actions, Art, isFirst, type Props } from '../../src/shared'

const embed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&disablekb=1&iv_load_policy=3`

export default function Hero({ id, settings, store, model }: Props) {
  const style = (model.settings.hero_style as string) || 'full'
  const banner: Banner | null = settings.banners[0] ?? null
  const video = settings.video ? youtubeId(settings.video) : null
  const priority = isFirst(model, id)
  const first = store.categories[0]
  const buttons = { ...settings, cta_link: settings.cta_link || (first ? `/${first.slug}` : '/') }
  const sizes = style === 'full' ? '100vw' : style === 'arch' ? '(min-width: 900px) 46vw, 100vw' : '(min-width: 900px) 88vw, 100vw'
  const text = settings.eyebrow || settings.title || settings.text || settings.cta_label || settings.cta2_label

  return (
    <section
      className="hero"
      data-style={style}
      data-first={priority || undefined}
      data-height={settings.height}
      data-align={settings.align}
      data-scheme={style === 'full' ? 'overlay' : settings.scheme || 'surface'}
      data-art={banner ? undefined : ''}
      style={{ '--shade': `${settings.overlay ?? 30}%` } as CSSProperties}
    >
      <div className="hero-media">
        {banner ? (
          <Art banner={banner} store={store} sizes={sizes} priority={priority} link={!text} portrait={style !== 'full'} className="hero-picture" />
        ) : (
          <span className="hero-art" aria-hidden="true">
            <span className="hero-sun" />
          </span>
        )}
        {video && (
          <iframe
            className="hero-video"
            data-mobile={settings.video_mobile || undefined}
            src={embed(video)}
            title={settings.title || 'Vídeo do banner'}
            loading={priority ? undefined : 'lazy'}
            tabIndex={-1}
            aria-hidden="true"
            allow="autoplay; encrypted-media; picture-in-picture"
          />
        )}
      </div>
      {text && (
        <div className="hero-text">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.text && <p className="lede">{settings.text}</p>}
          <Actions settings={buttons} store={store} />
          {settings.note && <p className="hero-note">{settings.note}</p>}
        </div>
      )}
      {style === 'postcard' && settings.stamp && (
        <span className="hero-stamp" aria-hidden="true">
          {settings.stamp}
        </span>
      )}
    </section>
  )
}
