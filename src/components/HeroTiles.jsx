import { content } from '../content.js'

function HeroTiles() {
  return (
    <nav className="hero-tiles" aria-label="Explore portfolio sections">
      {content.hero.tiles.map((tile, index) => (
        <a className={`hero-tile hero-tile--${index % 2 === 0 ? 'dark' : 'light'}`} href={`#${tile.target}`} key={tile.target}>
          <span className="hero-tile-label">{tile.label}</span>
          <span className="hero-tile-title">{tile.title}</span>
          <span className="hero-tile-arrow" aria-hidden="true">↗</span>
        </a>
      ))}
    </nav>
  )
}

export default HeroTiles
