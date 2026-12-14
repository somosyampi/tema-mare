import type { Banner } from '@useyampi/store-components/lib/home'
import type { CollectionValue } from '@useyampi/storefront-core/model'
import { ExampleProducts, Products } from '../../src/card'
import { Art, Block, Hint, More, type Props } from '../../src/shared'

export default function FeaturedCollection({ settings, store, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const banner: Banner | null = settings.banners[0] ?? null
  const products = (collection?.products ?? []).slice(0, 4)
  if (!products.length && !preview) return null
  const title = settings.title || collection?.name

  return (
    <Block settings={settings} name="feature">
      <div className="feature-grid wrap" data-flip={settings.flip || undefined}>
        <div className="feature-media" data-art={banner ? undefined : ''}>
          {banner ? <Art banner={banner} store={store} sizes="(min-width: 900px) 40vw, 100vw" portrait /> : <span className="feature-art" aria-hidden="true" />}
          {settings.badge && <span className="feature-badge">{settings.badge}</span>}
        </div>
        <div className="feature-body">
          <header className="intro">
            <div className="intro-text">
              {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
              {title && <h2>{title}</h2>}
              {settings.text && <p className="lede">{settings.text}</p>}
            </div>
          </header>
          {products.length ? <Products products={products} model={model} columns={2} mobile={2} /> : <ExampleProducts model={model} count={4} columns={2} />}
          {collection && settings.link_label && <More href={`/colecao/${collection.slug}`} label={settings.link_label} />}
          {!products.length && <Hint>Escolha uma coleção e um banner para esta seção.</Hint>}
        </div>
      </div>
    </Block>
  )
}
