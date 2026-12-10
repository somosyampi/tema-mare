import { Block, Icon, Intro, type Props, type Settings } from '../../src/shared'

export default function Care({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.text)
  if (!items.length) return null

  return (
    <Block settings={settings} name="care">
      <div className="care-box wrap" data-layout={settings.layout || 'row'}>
        <Intro settings={settings} center={settings.layout !== 'list'} />
        <ul className="care-list">
          {items.map((item, index) => (
            <li key={index}>
              <span className="care-icon">
                <Icon name={item.icon} />
              </span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
