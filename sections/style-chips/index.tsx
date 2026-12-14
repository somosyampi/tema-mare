import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, ImageValue } from '@useyampi/storefront-core/model'
import { Block, Intro, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Chip = { label: string; href: string; image: string | null }

export default function StyleChips({ settings, store }: Props) {
  const covers = new Map(store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])]).map((category) => [category.id, category.category_cover]))
  const chips = (settings.items as Settings[]).flatMap((item): Chip[] => {
    const category = item.category as CategoryValue | null
    const label = item.label || category?.name
    if (!label) return []
    const cover = (item.image as ImageValue | null)?.url ?? (category && covers.get(category.id))
    const href = category ? `/categoria/${category.slug}` : item.link ? route(item.link, store) : `/busca?q=${encodeURIComponent(label)}`
    return [{ label, href, image: cover ? https(cover) : null }]
  })
  if (!chips.length) return null

  return (
    <Block settings={settings} name="style-chips">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
        <ul className="chip-list" data-style={settings.style || 'pills'} data-align={settings.align}>
          {chips.map((chip, index) => (
            <li key={index}>
              <Link href={chip.href}>
                <span className="chip-media" data-empty={chip.image ? undefined : ''}>
                  {chip.image && <Image src={chip.image} alt="" fill sizes="96px" />}
                </span>
                <span className="chip-label">{chip.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
