import { motion } from 'framer-motion'

function Portrait({ src, alt }) {
  return (
    <motion.div
      className="portrait"
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <img className="portrait-image" src={src} alt={alt} />
      <span className="portrait-tint" aria-hidden="true" />
      <span className="portrait-glow" aria-hidden="true" />
    </motion.div>
  )
}

export default Portrait
