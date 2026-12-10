import { brl } from '@yampi/store-components/lib/format'
import type { CardProduct } from '@yampi/store-components/lib/types'
import { Price } from '@yampi/store-components/price'
import type { ImageValue } from '@yampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Hint, Intro, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Spot = { product: CardProduct; x: number; y: number }
type Look = { index: number; image: ImageValue | null; title: string; spots: Spot[] }

const clamp = (value: unknown, fallback: number) => Math.min(92, Math.max(8, Number(value ?? fallback)))

const EXAMPLES: Look[] = [1, 2, 3].map((index) => ({ index, image: null, title: `Look ${index}`, spots: [] }))

export default function Lookbook({ id, settings, preview }: Props) {
  const looks = (settings.looks as Settings[]).flatMap((look, index): Look[] => {
    const spots = [1, 2, 3].flatMap((n) => {
      const product = look[`product${n}`] as CardProduct | null
      return product ? [{ product, x: clamp(look[`x${n}`], 50), y: clamp(look[`y${n}`], 30 + n * 15) }] : []
    })
    if (!look.image && !spots.length) return []
    return [{ index, image: look.image, title: look.title || '', spots }]
  })
  const shown = looks.length ? looks : preview ? EXAMPLES : []
  if (!shown.length) return null

  return (
    <Block settings={settings} name="lookbook">
      <div className="wrap">
        <Intro settings={settings} />
      </div>
      <div className="rail-frame">
        <ul className="look-rail rail" tabIndex={0} aria-label={settings.title || 'Lookbook'}>
          {shown.map((look) => {
            const total = look.spots.reduce((sum, spot) => sum + spot.product.prices.data.price, 0)
            return (
              <li key={look.index} className="look">
                <div className="look-media">
                  {look.image ? <Image src={look.image.url} alt={look.image.alt || look.title} fill sizes="(min-width: 900px) 30vw, 78vw" /> : <span className="look-art" aria-hidden="true" />}
                  {look.spots.map((spot, n) => {
                    const [photo] = spot.product.images.data
                    return (
                      // `name` igual nos pontos do mesmo look: o navegador fecha um ao abrir outro.
                      <details key={n} className="look-spot" name={`look-${id}-${look.index}`} data-up={spot.y > 58 || undefined} style={{ '--x': `${spot.x}%`, '--y': `${spot.y}%` } as CSSProperties}>
                        <summary aria-label={`Ver ${spot.product.name}`} />
                        <Link href={`/produto/${spot.product.slug}`} className="look-card">
                          <span className="look-thumb">{photo && <Image src={photo.url} alt="" fill sizes="64px" />}</span>
                          <span className="look-card-text">
                            <span className="look-name">{spot.product.name}</span>
                            <Price prices={spot.product.prices.data} />
                          </span>
                        </Link>
                      </details>
                    )
                  })}
                </div>
                {(look.title || look.spots.length > 0) && (
                  <div className="look-info">
                    {look.title && <h3>{look.title}</h3>}
                    {look.spots.length > 0 && (
                      <ul className="look-items">
                        {look.spots.map((spot, n) => (
                          <li key={n}>
                            <Link href={`/produto/${spot.product.slug}`}>{spot.product.name}</Link>
                            <Price prices={spot.product.prices.data} />
                          </li>
                        ))}
                      </ul>
                    )}
                    {look.spots.length > 1 && (
                      <p className="look-total">
                        {settings.total_label || 'O look completo'} <strong>{brl(total)}</strong>
                      </p>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
      {!looks.length && (
        <div className="wrap">
          <Hint>Cada look leva uma foto e até três peças, com a posição do ponto sobre a foto.</Hint>
        </div>
      )}
    </Block>
  )
}
