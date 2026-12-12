import { content } from '../content.js'

function Navigation() {
  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <a className="site-nav-name" href="#top">{content.site.name}</a>
      <div className="site-nav-links">
        {content.navigation.map((item) => (
          <a key={item.target} href={`#${item.target}`}>{item.label}</a>
        ))}
      </div>
    </nav>
  )
}

export default Navigation
