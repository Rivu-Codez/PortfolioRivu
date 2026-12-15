import { useEffect, useRef, useState } from 'react'
import { animationConfig } from '../animationConfig.js'

function RevealSection({ children, animate = true, notifyRevealStart, className = '', ...props }) {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(!animate)

  useEffect(() => {
    if (!animate || isVisible) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      notifyRevealStart?.()
      setIsVisible(true)
      observer.disconnect()
    }, { rootMargin: animationConfig.reveal.triggerMargin, threshold: 0 })
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [animate, isVisible, notifyRevealStart])

  return <section ref={sectionRef} className={`${className}${animate ? ` reveal-section${isVisible ? ' reveal-section--visible' : ''}` : ''}`} {...props}>{children}</section>
}

export default RevealSection
