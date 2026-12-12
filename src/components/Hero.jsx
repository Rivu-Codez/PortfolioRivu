import { motion } from 'framer-motion'
import { content } from '../content.js'

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media">
        <motion.img
          className="hero-image"
          src={content.site.portrait}
          alt={content.site.portraitAlt}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-grid">
        <p className="eyebrow">{content.hero.eyebrow}</p>
        <div className="hero-heading">
          <h1 id="hero-title">{content.site.name}</h1>
          <p className="hero-tagline">{content.site.tagline}</p>
          <a className="hero-cta" href="#projects">{content.hero.ctaLabel}</a>
        </div>
        <p className="hero-index">01 / 05 <span>Machine learning in progress</span></p>
      </div>
    </section>
  )
}

export default Hero
