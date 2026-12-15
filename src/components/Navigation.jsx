import { useEffect, useRef, useState } from 'react'
import { content } from '../content.js'
import { animationConfig } from '../animationConfig.js'

function Navigation({ animationsEnabled = true }) {
  const navRef = useRef(null)
  const [isHidden, setIsHidden] = useState(false)
  const [introFinished, setIntroFinished] = useState(!animationsEnabled)

  useEffect(() => {
    if (!animationsEnabled) {
      setIntroFinished(true)
      return undefined
    }
    const timer = window.setTimeout(() => setIntroFinished(true), animationConfig.intro.targetDuration * 1000)
    return () => window.clearTimeout(timer)
  }, [animationsEnabled])

  useEffect(() => {
    const nav = navRef.current
    let lastScrollY = window.scrollY
    let frame = 0

    const updateVisibility = () => {
      frame = 0
      const currentScrollY = window.scrollY
      const scrollDelta = currentScrollY - lastScrollY
      const hasFocus = nav?.contains(document.activeElement)

      if (!introFinished) return

      if (currentScrollY <= animationConfig.nav.hideAfter || scrollDelta < -animationConfig.nav.ignoreDelta || hasFocus) {
        setIsHidden(false)
      } else if (scrollDelta > animationConfig.nav.ignoreDelta) {
        setIsHidden(true)
      }

      lastScrollY = currentScrollY
    }

    const handleScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateVisibility)
    }

    const handleFocusIn = () => setIsHidden(false)

    window.addEventListener('scroll', handleScroll, { passive: true })
    nav?.addEventListener('focusin', handleFocusIn)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      nav?.removeEventListener('focusin', handleFocusIn)
      if (frame !== 0) window.cancelAnimationFrame(frame)
    }
  }, [introFinished])

  return (
    <div className="site-nav-intro">
      <nav ref={navRef} className={`site-nav${isHidden ? ' site-nav--hidden' : ''}`} aria-label="Primary navigation">
        <a className="site-nav-name" href="#top" aria-label={content.site.navigationAriaLabel}>{content.site.navigationLabel}</a>
        <div className="site-nav-links">
          {content.navigation.map((item) => (
            <a key={item.target} href={`#${item.target}`}>{item.label}</a>
          ))}
        </div>
      </nav>
    </div>
  )
}

export default Navigation
