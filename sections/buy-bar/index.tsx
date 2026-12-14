import { brl } from '@useyampi/store-components/lib/format'
import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { Price } from '@useyampi/store-components/price'
import type { Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function BuyBar({ settings, model }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const { product } = model
  const [photo] = product.images
  const pix = product.prices.pix && product.prices.pix.discount_percent > 0 ? product.prices.pix.price : null

  return (
    <aside className="buy-bar" aria-label="Barra de compra">
      <div className="buy-bar-inner">
        <span className="buy-bar-thumb">{photo && <Image src={photo.url} alt="" fill sizes="56px" />}</span>
        <p className="buy-bar-name">{product.name}</p>
        <div className="buy-bar-price">
          <Price prices={product.prices} />
          {pix !== null && settings.show_pix !== false && <span className="note">{brl(pix)} no Pix</span>}
        </div>
        <a href={`#${OFFER_ID}`} className="button buy-bar-button">
          {settings.label || 'Comprar agora'}
        </a>
      </div>
    </aside>
  )
}
