import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, ImageValue, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Intro, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Tile = { id: number; name: string; slug: string; cover: string | null; note: string | null }

function tiles(store: Store, items: { category: CategoryValue | null; image: ImageValue | null; note?: string | null }[]): Tile[] {
  const all = store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])])
  const covers = new Map(all.map((category) => [category.id, category.category_cover]))
  const chosen = items.flatMap(({ category, image, note }) => {
    if (!category) return []
    const cover = image?.url ?? covers.get(category.id)
    return [{ ...category, cover: cover ? https(cover) : null, note: note || null }]
  })
  return chosen.length ? chosen : store.categories.map(({ id, name, slug, category_cover }) => ({ id, name, slug, cover: category_cover ? https(category_cover) : null, note: null }))
}

export default function Categories({ settings, store, model }: Props) {
  const categories = tiles(store, settings.items)
  if (!categories.length) return null
  const columns = Number(settings.columns) || 4
  const style = (model.settings.categories_style as string) || 'arch'

  return (
    <Block settings={settings} name="categories">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
        <ul className="category-grid" data-style={style} data-mobile={settings.mobile} style={{ '--cols': Math.min(columns, categories.length) } as CSSProperties}>
          {categories.map((category, index) => (
            <li key={category.id} style={{ '--i': index } as CSSProperties}>
              <Link href={`/categoria/${category.slug}`}>
                <span className="category-media" data-empty={category.cover ? undefined : ''}>
                  {category.cover && <Image src={category.cover} alt="" fill sizes={`(min-width: 900px) ${Math.round(100 / columns)}vw, 45vw`} />}
                </span>
                <span className="category-name">
                  {category.name}
                  {category.note && <small>{category.note}</small>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
