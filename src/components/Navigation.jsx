import { useEffect, useRef, useState } from 'react'
import { content } from '../content.js'

function Navigation() {
  const navRef = useRef(null)
  const [isHidden, setIsHidden] = useState(false)

  useEffect(() => {
    const nav = navRef.current
    let lastScrollY = window.scrollY
    let frame = 0

    const updateVisibility = () => {
      frame = 0
      const currentScrollY = window.scrollY
      const scrollDelta = currentScrollY - lastScrollY
      const hasFocus = nav?.contains(document.activeElement)

      if (currentScrollY <= 80 || scrollDelta < -8 || hasFocus) {
        setIsHidden(false)
      } else if (scrollDelta > 8) {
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
  }, [])

  return (
    <nav ref={navRef} className={`site-nav${isHidden ? ' site-nav--hidden' : ''}`} aria-label="Primary navigation">
      <a className="site-nav-name" href="#top" aria-label={content.site.navigationAriaLabel}>{content.site.navigationLabel}</a>
      <div className="site-nav-links">
        {content.navigation.map((item) => (
          <a key={item.target} href={`#${item.target}`}>{item.label}</a>
        ))}
      </div>
    </nav>
  )
}

export default Navigation
