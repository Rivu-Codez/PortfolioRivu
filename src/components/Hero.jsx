import { content } from '../content.js'
import Portrait from './Portrait.jsx'

function Hero() {
  const [taglineLead, taglineAccent] = content.site.tagline.split(' toward ')

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media">
        <Portrait src={content.site.portrait} alt={content.site.portraitAlt} />
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-grid">
        <p className="eyebrow">{content.hero.eyebrow}</p>
        <div className="hero-heading">
          <h1 id="hero-title">{content.site.name}</h1>
          <p className="hero-tagline">{taglineLead} toward <span>{taglineAccent}</span></p>
          <div className="hero-actions">
            <a className="hero-text-link" href="#projects">{content.hero.ctaLabel}<span aria-hidden="true">↗</span></a>
            <a className="hero-contact-link" href="#contact">{content.hero.contactLabel}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
