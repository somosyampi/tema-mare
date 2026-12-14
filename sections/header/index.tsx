import { CartButton } from '@useyampi/store-components/cart'
import type { Category } from '@useyampi/store-components/lib/types'
import { SearchBox } from '@useyampi/store-components/search'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import { Icon, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir a sacola, {count} item', open_other: 'Abrir a sacola, {count} itens' }

function Panel({ category }: { category: Category }) {
  const children = category.children?.data ?? []
  if (!children.length) return null

  return (
    <div className="nav-panel">
      <ul data-long={children.length > 8 || undefined}>
        {children.map((child) => (
          <li key={child.id}>
            <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
          </li>
        ))}
      </ul>
      <Link href={`/categoria/${category.slug}`} className="more">
        Ver tudo em {category.name}
        <Icon name="arrow-right" />
      </Link>
    </div>
  )
}

export default function Header({ settings, store, model }: Props) {
  const global = model.settings
  const style = (global.header_style as string) || 'float'
  const over = global.header_transparent !== false && model.sections[0]?.type === 'hero' && (global.hero_style || 'full') === 'full'
  const promotions = settings.promotions !== false ? store.promotions : []
  const whatsapp = settings.menu_whatsapp !== false && store.company.whatsapp?.number ? store.company.whatsapp : null
  const logo = (
    <Link href="/" className="logo">
      {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="260px" loading="eager" /> : store.name}
    </Link>
  )

  return (
    <header
      className="site-header"
      data-style={style}
      data-sticky={global.header_sticky !== false || undefined}
      data-over={over || undefined}
      data-mobile-menu={global.mobile_menu || 'drawer'}
      data-divider={settings.divider || undefined}
    >
      <div className="header-bar">
        <button className="icon-button menu-toggle" popoverTarget="menu" aria-label="Abrir menu">
          <Icon name="menu" />
        </button>
        {logo}
        <nav className="nav" aria-label="Principal">
          <ul>
            {store.categories.map((category) => (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>
                  {category.name}
                  {category.children?.data.length ? <Icon name="chevron-down" /> : null}
                </Link>
                <Panel category={category} />
              </li>
            ))}
            {promotions.map((promotion) => (
              <li key={promotion.slug}>
                <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
                  {promotion.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <button className="icon-button" popoverTarget="busca" aria-label="Buscar">
            <Icon name="search" />
          </button>
          <CartButton labels={CART_LABELS} />
        </div>
      </div>

      <div id="busca" popover="auto" className="search-panel">
        <div className="search-inner">
          <SearchBox
            endpoint={model.searchUrl}
            storeId={store.id}
            complete={settings.search_complete !== false}
            popular={settings.search_popular !== false}
            terms={settings.search_terms?.split('\n')}
            panel="busca"
            labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
          />
          <button className="icon-button" popoverTarget="busca" popoverTargetAction="hide" aria-label="Fechar busca">
            <Icon name="close" />
          </button>
        </div>
      </div>

      <nav id="menu" popover="auto" className="menu" aria-label="Menu">
        <div className="menu-head">
          <p className="eyebrow">{settings.menu_title || 'Menu'}</p>
          <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        <ul className="menu-list">
          {store.categories.map((category) =>
            category.children?.data.length ? (
              <li key={category.id}>
                <details>
                  <summary>
                    {category.name}
                    <Icon name="chevron-down" />
                  </summary>
                  <ul>
                    <li>
                      <Link href={`/categoria/${category.slug}`}>Ver tudo</Link>
                    </li>
                    {category.children.data.map((child) => (
                      <li key={child.id}>
                        <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ) : (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
              </li>
            ),
          )}
          {promotions.map((promotion) => (
            <li key={promotion.slug}>
              <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
                {promotion.name}
              </Link>
            </li>
          ))}
        </ul>
        {settings.pages !== false && store.pages.length > 0 && (
          <ul className="menu-pages">
            {store.pages.map((page) => (
              <li key={page.slug}>
                <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
              </li>
            ))}
          </ul>
        )}
        {whatsapp && (
          <a className="menu-whatsapp" href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
            <Icon name="chat" />
            <span>
              Dúvida sobre o tamanho? <strong>Fale com a gente</strong>
            </span>
          </a>
        )}
      </nav>
    </header>
  )
}
