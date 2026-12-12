import { motion, useReducedMotion } from 'framer-motion'

function RevealSection({ children, ...props }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.section
      {...props}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={reducedMotion ? undefined : { duration: 0.45, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  )
}

export default RevealSection
