import { Block, Icon, Rich, type Props, type Settings } from '../../src/shared'
import { SIZE_GUIDE_ID } from '../product-main'

export default function SizeTable({ settings }: Props) {
  const rows = (settings.rows as Settings[]).filter((row) => row.size)
  if (!rows.length) return null
  const columns = [settings.column1, settings.column2, settings.column3].map((label, index) => ({ label, key: `value${index + 1}` })).filter((column) => column.label)
  const popup = settings.display !== 'section'
  const title = settings.title || 'Tabela de medidas'

  const table = (
    <div className="size-table">
      <header className="size-head">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <h2>{title}</h2>
        {settings.text && <p className="lede">{settings.text}</p>}
      </header>
      <div className="size-scroll" tabIndex={0} role="region" aria-label={title}>
        <table>
          <thead>
            <tr>
              <th scope="col">{settings.size_label || 'Tamanho'}</th>
              {columns.map((column) => (
                <th key={column.key} scope="col">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index}>
                <th scope="row">{row.size}</th>
                {columns.map((column) => (
                  <td key={column.key}>{row[column.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {settings.how?.length > 0 && (
        <div className="size-how">
          <Icon name="ruler" />
          <Rich value={settings.how} />
        </div>
      )}
    </div>
  )

  return popup ? (
    <div id={SIZE_GUIDE_ID} popover="auto" className="size-popup" aria-label={title}>
      <button className="icon-button size-close" popoverTarget={SIZE_GUIDE_ID} popoverTargetAction="hide" aria-label="Fechar a tabela de medidas">
        <Icon name="close" />
      </button>
      {table}
    </div>
  ) : (
    <Block settings={settings} name="sizes" attrs={{ id: SIZE_GUIDE_ID }}>
      <div className="wrap">{table}</div>
    </Block>
  )
}
