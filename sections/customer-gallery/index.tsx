import type { CardProduct } from '@useyampi/store-components/lib/types'
import type { ImageValue } from '@useyampi/storefront-core/model'
import { Actions, Block, Hint, Intro, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Shot = { image: ImageValue | null; name: string; quote: string; product: CardProduct | null }

const EXAMPLES: Shot[] = [1, 2, 3, 4, 5].map(() => ({ image: null, name: '@cliente', quote: 'A foto e o recado de quem comprou aparecem aqui.', product: null }))

export default function CustomerGallery({ settings, store, preview }: Props) {
  const own = (settings.items as Settings[]).filter((item) => item.image || item.quote).map((item): Shot => ({ image: item.image, name: item.name || '', quote: item.quote || '', product: item.product }))
  const shots = own.length ? own : preview ? EXAMPLES : []
  if (!shots.length) return null

  return (
    <Block settings={settings} name="gallery">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
        <ul className={settings.layout === 'rail' ? 'gallery-wall rail' : 'gallery-wall'} data-layout={settings.layout || 'mosaic'} tabIndex={settings.layout === 'rail' ? 0 : undefined} aria-label={settings.title || 'Fotos de clientes'}>
          {shots.map((shot, index) => (
            <li key={index}>
              <figure>
                <span className="gallery-photo" data-empty={shot.image ? undefined : ''}>
                  {shot.image && <Image src={shot.image.url} alt={shot.image.alt || `Foto enviada por ${shot.name || 'uma cliente'}`} fill sizes="(min-width: 900px) 25vw, 50vw" />}
                </span>
                {(shot.quote || shot.name || shot.product) && (
                  <figcaption>
                    {shot.quote && <blockquote>{shot.quote}</blockquote>}
                    {shot.name && <cite>{shot.name}</cite>}
                    {shot.product && <Link href={`/produto/${shot.product.slug}`}>{settings.product_label || 'Ver a peça'}</Link>}
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
        <Actions settings={settings} store={store} />
        {!own.length && <Hint>Envie as fotos que as clientes postaram, com o nome e um recado de cada uma.</Hint>}
      </div>
    </Block>
  )
}
