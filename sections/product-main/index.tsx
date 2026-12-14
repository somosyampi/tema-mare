import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import type { Model } from '@useyampi/storefront-core/model'
import { Fragment, type ReactNode } from 'react'
import { Icon, Rich, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export const PHOTO_SIZES = '(min-width: 1000px) 44vw, 100vw'
const RAIL_SIZES = '(min-width: 1000px) 36vw, 84vw'
const GRID_SIZES = '(min-width: 1000px) 28vw, 84vw'
const GRID_FIRST = '(min-width: 1000px) 56vw, 84vw'
export const THUMB = { width: 72, height: 90 }
export const SIZE_GUIDE_ID = 'guia-de-tamanhos'

export const VIEW_LABELS = {
  add: 'Adicionar à sacola',
  choose: 'Escolha: {name}',
  lowStock_one: 'Última unidade',
  lowStock_other: 'Últimas {count} unidades',
  groups: 'Outras cores e estampas',
}

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

export function SizeGuide({ model, label }: { model: Model; label?: string }) {
  const table = model.sections.find((section) => section.type === 'size-table')
  if (!table) return null
  const text = label || 'Guia de tamanhos'

  return table.settings.display === 'section' ? (
    <a className="size-guide" href={`#${SIZE_GUIDE_ID}`}>
      <Icon name="ruler" />
      {text}
    </a>
  ) : (
    <button className="size-guide" popoverTarget={SIZE_GUIDE_ID}>
      <Icon name="ruler" />
      {text}
    </button>
  )
}

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const trust = (settings.trust as Settings[]).filter((item) => item.text)
  const chosen = (model.settings.product_layout as string) || 'editorial'
  const layout = chosen !== 'single' && product.images.length < 2 ? 'single' : chosen
  const own = layout !== 'single'
  const minimal = settings.info_layout !== 'standard'
  // Com as fotos fora da ProductView, a foto dela fica escondida: com o mesmo `sizes`, o navegador baixa uma só vez a primeira foto.
  const sizes = layout === 'editorial' ? RAIL_SIZES : layout === 'grid' ? GRID_FIRST : PHOTO_SIZES
  const details = [
    product.description && { id: 'descricao', title: settings.description_title || 'Descrição', open: settings.description_open, body: <Prose html={product.description} /> },
    settings.show_specifications && product.specifications && { id: 'detalhes', title: settings.specifications_title || 'Detalhes da peça', open: false, body: <Specs html={product.specifications} /> },
    settings.show_shipping && {
      id: 'entrega',
      title: settings.shipping_title || 'Entrega e trocas',
      open: false,
      body: (
        <div className="prose">
          <Rich value={settings.shipping_text} />
          {store.pages.length > 0 && (
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
  ].filter(Boolean) as { id: string; title: string; open: boolean; body: ReactNode }[]

  const story =
    details.length > 0 &&
    (minimal ? (
      <div className="product-details" data-style="minimal">
        {details.map((detail) => (
          <Accordion key={detail.id} title={detail.title} open={layout === 'editorial' && detail.id === 'descricao' ? true : undefined}>
            {detail.body}
          </Accordion>
        ))}
      </div>
    ) : model.settings.product_info === 'tabs' ? (
      <div className="info-tabs">
        {details.map((detail, index) => (
          <Fragment key={detail.id}>
            <input type="radio" name="informacoes" id={`info-${detail.id}`} defaultChecked={index === 0} />
            <label htmlFor={`info-${detail.id}`}>{detail.title}</label>
          </Fragment>
        ))}
        {details.map((detail) => (
          <section key={detail.id}>
            <h2>{detail.title}</h2>
            {detail.body}
          </section>
        ))}
      </div>
    ) : (
      <div className="product-details">
        {details.map((detail) => (
          <Accordion key={detail.id} title={detail.title} open={detail.open}>
            {detail.body}
          </Accordion>
        ))}
      </div>
    ))

  return (
    <div className="product-page wrap" data-layout={layout} data-photos={model.settings.product_photos || 'rounded'} data-fit={settings.image_fit} data-tiers={settings.tiers_style} data-kits={settings.kits_style}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      {own && (
        // ponytail: o carrossel e a grade mostram as fotos do produto, não as da variação escolhida; para trocá-las, eles teriam de ir para a ProductView.
        <ul className="pdp-photos rail" tabIndex={0} aria-label={`Fotos de ${product.name}`} data-count={product.images.length}>
          {product.images.map((image, index) => (
            <li key={image.url}>
              <Image src={image.url} alt={index ? '' : product.name} fill sizes={index ? (layout === 'grid' ? GRID_SIZES : RAIL_SIZES) : sizes} loading={index ? 'lazy' : 'eager'} fetchPriority={index ? undefined : 'high'} />
            </li>
          ))}
        </ul>
      )}

      <div className="pdp-main" id={OFFER_ID}>
        <ProductView
          name={product.name}
          brand={settings.show_brand ? product.brand : undefined}
          images={product.images}
          prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
          variations={product.variations}
          skus={product.skus}
          tiers={settings.show_tiers ? product.tiers : []}
          flags={product.flags}
          ratings={settings.show_ratings ? product.rated?.ratings : undefined}
          warranty={settings.show_warranty ? product.warranty : undefined}
          installments={settings.show_installments ? product.installments : undefined}
          cashbacks={settings.show_cashback ? store.cashbacks : []}
          cashbackFormat={settings.cashback_format}
          cashbackThreshold={settings.cashback_threshold}
          cashbackFrom={settings.cashback_from}
          lowStock={settings.low_stock}
          groups={product.groups}
          sizes={sizes}
          thumb={THUMB}
          labels={{
            ...VIEW_LABELS,
            add: settings.add_label || VIEW_LABELS.add,
            ...(settings.tiers_title && { tiers: settings.tiers_title }),
            ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
            ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
          }}
        >
          <SizeGuide model={model} label={settings.size_guide_label} />
          {trust.length > 0 && (
            <ul className="product-trust">
              {trust.map((item, index) => (
                <li key={index}>
                  <Icon name={item.icon} />
                  {item.text}
                </li>
              ))}
            </ul>
          )}
          {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
          {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { eyebrow: settings.kits_title } : undefined} />)}
          {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
          {!own && story}
        </ProductView>
      </div>

      {own && story && <div className="pdp-story">{story}</div>}
    </div>
  )
}
