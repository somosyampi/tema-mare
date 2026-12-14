import { brl } from '@useyampi/store-components/lib/format'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Block, Hint, Icon, Intro, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function SetMatch({ settings, model, preview }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const current = model.product
  const pair = (settings.pairs as Settings[]).find((item) => item.piece?.id === current.id || item.match?.id === current.id)
  const other = (pair ? (pair.piece?.id === current.id ? pair.match : pair.piece) : null) as CardProduct | null
  if (!other) return preview && <Hint>Em Peças que combinam, ligue este produto à peça do conjunto: a seção aparece nos dois.</Hint>
  const quick = quickBuySku(other)
  const [photo] = current.images
  const [match] = other.images.data
  const total = current.prices.price + other.prices.data.price

  return (
    <Block settings={settings} name="set-match">
      <div className="set-grid wrap">
        <Intro settings={settings} />
        <div className="set-pair">
          <figure className="set-piece" data-current="">
            <span className="set-photo">{photo && <Image src={photo.url} alt="" fill sizes="(min-width: 900px) 18vw, 40vw" />}</span>
            <figcaption>
              <span className="set-tag">{settings.current_label || 'Você está vendo'}</span>
              <span className="set-name">{current.name}</span>
              <Price prices={current.prices} />
            </figcaption>
          </figure>
          <span className="set-plus" aria-hidden="true">
            <Icon name="plus" />
          </span>
          <figure className="set-piece">
            <Link href={`/produto/${other.slug}`} className="set-photo">
              {match && <Image src={match.url} alt="" fill sizes="(min-width: 900px) 18vw, 40vw" />}
            </Link>
            <figcaption>
              <span className="set-tag">{settings.match_label || 'Combina com'}</span>
              <Link href={`/produto/${other.slug}`} className="set-name">
                {other.name}
              </Link>
              <Price prices={other.prices.data} />
            </figcaption>
          </figure>
          <div className="set-total">
            <p>
              {settings.total_label || 'O conjunto completo'}
              <strong>{brl(total)}</strong>
            </p>
            {quick ? (
              <QuickBuy skuId={quick} name={other.name} labels={{ add: 'Adicionar {name} à sacola' }} />
            ) : (
              <Link href={`/produto/${other.slug}`} className="button button-secondary">
                {settings.button || 'Escolher o tamanho da outra peça'}
                <Icon name="arrow-right" />
              </Link>
            )}
            {settings.note && <p className="note">{settings.note}</p>}
          </div>
        </div>
      </div>
    </Block>
  )
}
