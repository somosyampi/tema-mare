import type { CollectionValue } from '@useyampi/storefront-core/model'
import { ExampleProducts, Products } from '../../src/card'
import { Block, Hint, Icon, Intro, More, type Props } from '../../src/shared'

export default function BikiniBuilder({ settings, model, preview }: Props) {
  const steps = [
    { step: 1, title: settings.top_title || 'Escolha o top', collection: settings.top as CollectionValue | null },
    { step: 2, title: settings.bottom_title || 'Escolha a calcinha', collection: settings.bottom as CollectionValue | null },
  ]
  const ready = steps.every(({ collection }) => collection?.products.length)
  if (!ready && !preview) return null

  return (
    <Block settings={settings} name="builder">
      <div className="wrap">
        <Intro settings={settings} center />
        <div className="builder-grid">
          {steps.map(({ step, title, collection }) => (
            <div className="builder-col" key={step}>
              <header className="builder-head">
                <span className="builder-step" aria-hidden="true">
                  {step}
                </span>
                <h3>{title}</h3>
                {collection && settings.link_label && <More href={`/colecao/${collection.slug}`} label={settings.link_label} />}
              </header>
              {collection?.products.length ? (
                <Products products={collection.products} model={model} layout="rail" columns={2} mobile={2} label={title} />
              ) : (
                <ExampleProducts model={model} count={2} columns={2} />
              )}
            </div>
          ))}
          <span className="builder-plus" aria-hidden="true">
            <Icon name="plus" />
          </span>
        </div>
        {settings.note && (
          <p className="builder-note">
            <Icon name="ruler" />
            {settings.note}
          </p>
        )}
        {!ready && <Hint>Escolha a coleção dos tops e a das calcinhas: cada uma vira um carrossel, lado a lado.</Hint>}
      </div>
    </Block>
  )
}
