import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { animationConfig } from '../animationConfig.js'

function OrbitBubbles({ bubbles, hint }) {
  const stageRef = useRef(null)
  const [openLabel, setOpenLabel] = useState(null)
  const [hasInteracted, setHasInteracted] = useState(false)

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') setOpenLabel(null)
    }

    window.addEventListener('keydown', closeOnEscape)
    function closeOnOutsidePointer(event) {
      if (!stageRef.current?.contains(event.target)) setOpenLabel(null)
    }

    window.addEventListener('pointerdown', closeOnOutsidePointer)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('pointerdown', closeOnOutsidePointer)
    }
  }, [])

  function openBubble(label) {
    setHasInteracted(true)
    setOpenLabel(label)
  }

  function toggleBubble(label) {
    setHasInteracted(true)
    setOpenLabel((current) => (current === label ? null : label))
  }

  function handleSeeMore(event, target) {
    event.preventDefault()
    setOpenLabel(null)
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="orbit-stage" ref={stageRef} aria-label="Explore portfolio sections">
      <div className="orbit-ring" aria-hidden="true" />
      <div className={`orbit-bubbles${openLabel ? ' is-paused' : ''}`}>
        {bubbles.map((bubble, index) => {
          const isOpen = openLabel === bubble.label

          return (
            <div
              className={`orbit-bubble-wrap orbit-bubble-wrap--${index + 1}${isOpen ? ' is-open' : ''}`}
              key={bubble.label}
              onMouseEnter={() => openBubble(bubble.label)}
              onMouseLeave={() => setOpenLabel((current) => (current === bubble.label ? null : current))}
            >
              <button
                className="orbit-bubble"
                type="button"
                aria-label={`Open ${bubble.label} preview`}
                aria-expanded={isOpen}
                aria-controls={`bubble-preview-${index}`}
                onClick={() => toggleBubble(bubble.label)}
              >
                <span aria-hidden="true">{bubble.label.slice(0, 1)}</span>
                <span className="orbit-bubble-label">{bubble.label}</span>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className="bubble-card"
                    id={`bubble-preview-${index}`}
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: animationConfig.interaction.orbitPreviewDuration }}
                  >
                    <strong>{bubble.label}</strong>
                    <span>{bubble.preview}</span>
                    {bubble.target && (
                      <a href={`#${bubble.target}`} onClick={(event) => handleSeeMore(event, bubble.target)}>
                        See more
                      </a>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
      <AnimatePresence>
        {!hasInteracted && (
          <motion.p className="orbit-hint" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: animationConfig.interaction.orbitPreviewDuration }}>
            {hint}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default OrbitBubbles
