import { LandingOffer } from '@useyampi/store-components/landing-offer'
import type { Props } from '../../src/shared'
import { PHOTO_SIZES, SizeGuide, THUMB, VIEW_LABELS } from '../product-main'

export default function KitOffer({ settings, store, model }: Props) {
  if (model.page !== 'landing') return null
  const { name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated } = model.product

  return (
    <div className="lp-offer wrap" data-photos={model.settings.product_photos || 'rounded'}>
      <LandingOffer
        settings={settings}
        product={{ name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated: rated && { ratings: rated.ratings } }}
        checkout={store.checkout}
        cashbacks={store.cashbacks}
        sizes={PHOTO_SIZES}
        thumb={THUMB}
        labels={{ choose: VIEW_LABELS.choose, lowStock_one: VIEW_LABELS.lowStock_one, lowStock_other: VIEW_LABELS.lowStock_other, addKit: 'Adicionar o kit à sacola' }}
      >
        <SizeGuide model={model} />
      </LandingOffer>
    </div>
  )
}
