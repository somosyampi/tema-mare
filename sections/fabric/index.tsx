import { Block, Icon, Intro, type Props, type Settings } from '../../src/shared'

export default function Fabric({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title)
  if (!items.length) return null

  return (
    <Block settings={settings} name="fabric">
      <div className="fabric-grid wrap" data-layout={settings.layout || 'split'}>
        <Intro settings={settings} center={settings.layout === 'grid'} />
        <ul className="fabric-list" data-count={items.length}>
          {items.map((item, index) => (
            <li key={index}>
              <span className="fabric-icon">
                <Icon name={item.icon} />
              </span>
              <strong>{item.title}</strong>
              {item.text && <span>{item.text}</span>}
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
