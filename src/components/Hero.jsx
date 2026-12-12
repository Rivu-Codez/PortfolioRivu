import { motion } from 'framer-motion'
import { content } from '../content.js'
import OrbitBubbles from './OrbitBubbles.jsx'

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">{content.hero.eyebrow}</p>
        <h1 id="hero-title">{content.site.name}</h1>
        <p className="hero-tagline">{content.site.tagline}</p>
      </div>

      <div className="portrait-wrap">
        <div className="portrait-glow" aria-hidden="true" />
        <motion.img
          className="portrait"
          src={content.site.portrait}
          alt={content.site.portraitAlt}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>

      <OrbitBubbles bubbles={content.hero.bubbles} hint={content.hero.interactionHint} />
    </section>
  )
}

export default Hero
