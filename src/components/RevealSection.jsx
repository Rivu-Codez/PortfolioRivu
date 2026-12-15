import { useEffect, useRef, useState } from 'react'
import { animationConfig } from '../animationConfig.js'
import { logAnimation } from '../animationDebug.js'

function RevealSection({ children, animate = true, notifyRevealStart, className = '', ...props }) {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(!animate)

  useEffect(() => {
    if (!animate || isVisible) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      logAnimation(props.id || 'section reveal', 'shown instantly: IntersectionObserver unavailable')
      setIsVisible(true)
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      notifyRevealStart?.()
      const alreadyVisible = entry.boundingClientRect.top > 0 && entry.boundingClientRect.top < window.innerHeight
      logAnimation(props.id || 'section reveal', alreadyVisible ? 'shown instantly: already visible so shown instantly' : 'played normally')
      setIsVisible(true)
      observer.disconnect()
    }, { rootMargin: animationConfig.reveal.triggerMargin, threshold: 0 })
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [animate, isVisible, notifyRevealStart])

  return <section ref={sectionRef} className={`${className}${animate ? ` reveal-section${isVisible ? ' reveal-section--visible' : ''}` : ''}`} {...props}>{children}</section>
}

export default RevealSection
