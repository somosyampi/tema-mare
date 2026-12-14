import { whatsappUrl } from '@useyampi/store-components/topbar'
import { Icon, route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function TopBar({ settings, store }: Props) {
  const whatsapp = settings.whatsapp ? store.company.whatsapp : null
  const phone = settings.phone ? store.company.phone : null
  if (!whatsapp?.number && !phone?.number && !settings.tracking && !settings.message) return null

  return (
    <aside className="topbar" aria-label="Contato da loja">
      <div className="wrap">
        {settings.message && <p className="topbar-message">{settings.message}</p>}
        <ul>
          {whatsapp?.number && (
            <li>
              <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
                <Icon name="chat" />
                WhatsApp {whatsapp.formated_number}
              </a>
            </li>
          )}
          {phone?.number && (
            <li>
              <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>
                <Icon name="phone" />
                {phone.formated_number}
              </a>
            </li>
          )}
          {settings.tracking && (
            <li>
              <Link href={route(settings.tracking, store)} rel="nofollow">
                <Icon name="package" />
                Rastrear pedido
              </Link>
            </li>
          )}
        </ul>
      </div>
    </aside>
  )
}
