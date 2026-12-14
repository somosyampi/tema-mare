import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Model } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { EXAMPLE_IMAGE, parcelsText } from './shared'
import Image from './shims/image'
import Link from './shims/link'

const LABELS = { add: 'Adicionar {name} à sacola' }

export const cardSizes = (columns = 4, mobile = 2) => `(min-width: 1000px) ${Math.round(100 / columns)}vw, (min-width: 700px) 34vw, ${Math.round(100 / mobile)}vw`

type CardProps = { product: CardProduct; model: Model; sizes: string; eager?: boolean }

export function Card({ product, model, sizes, eager = false }: CardProps) {
  const global = model.settings
  const prices = product.prices.data
  const [photo, back] = product.images.data
  const quick = global.quick_buy !== false ? quickBuySku(product) : null
  const choose = global.quick_buy !== false && !quick && product.has_variations === true && product.blocked_sale !== true
  const off = prices.has_promotion && prices.percent_discount >= 1
  const pix = global.card_pix !== false && prices.pix && prices.pix.discount_percent > 0 && prices.pix.price < prices.price ? prices.pix.price : null
  const parcels = global.card_installments !== false ? parcelsText(prices.price, model.store) : null
  const href = `/produto/${product.slug}`

  return (
    <li className="card">
      <Link href={href} className="card-link">
        <span className="card-media">
          {photo ? <Image src={photo.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} /> : <span className="card-blank" />}
          {/* Fica com display: none até o hover: com loading="lazy", o navegador só a pede quando aparece. */}
          {back && global.card_hover !== false && <Image className="card-back" src={back.url} alt="" fill sizes={sizes} loading="lazy" />}
          <Flags flags={product.flags?.data} />
          {off && <span className="card-off">−{Math.round(prices.percent_discount)}%</span>}
        </span>
        <span className="card-name">{product.name}</span>
        {product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} labels={{ count_one: '({count})', count_other: '({count})' }} /> : null}
      </Link>
      <div className="card-price">
        <Price prices={prices} />
        {pix !== null && (
          <p className="card-pix">
            <strong>{brl(pix)}</strong> no Pix
          </p>
        )}
        {parcels && (
          <p className="card-parcels">
            ou {parcels.replace(' sem juros', '')}
            <span className="card-interest"> sem juros</span>
          </p>
        )}
      </div>
      {quick && <QuickBuy skuId={quick} name={product.name} labels={LABELS} />}
      {/* O card inteiro já é o link: este repete o destino para o mouse, fora do teclado e do leitor de tela. */}
      {choose && (
        <Link href={href} className="card-choose" tabIndex={-1} aria-hidden="true">
          Escolher tamanho
        </Link>
      )}
    </li>
  )
}

type GridProps = { products: CardProduct[]; model: Model; layout?: string; columns?: number; mobile?: number; eager?: number; label?: string }

export function Products({ products, model, layout = 'grid', columns = 4, mobile = 2, eager = 0, label }: GridProps) {
  const sizes = cardSizes(columns, mobile)
  const rail = layout === 'rail'
  const list = (
    <ul
      className={rail ? 'products rail' : 'products'}
      data-layout={layout}
      data-card={model.settings.card_style || 'soft'}
      style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': mobile } as CSSProperties}
      tabIndex={rail ? 0 : undefined}
      aria-label={rail ? label || 'Produtos' : undefined}
    >
      {products.map((product, index) => (
        <Card key={product.id} product={product} model={model} sizes={sizes} eager={index < eager} />
      ))}
    </ul>
  )

  return rail ? <div className="rail-frame">{list}</div> : list
}

export function ExampleProducts({ model, count = 4, columns = 4 }: { model: Model; count?: number; columns?: number }) {
  return (
    <ul className="products" data-layout="grid" data-card={model.settings.card_style || 'soft'} style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': 2 } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <span className="card-link">
            <span className="card-media">
              <img className="example" src={EXAMPLE_IMAGE} alt="" />
            </span>
            <span className="card-name">Nome do produto</span>
          </span>
          <div className="card-price">
            <p className="price">
              <span>R$ 0,00</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
