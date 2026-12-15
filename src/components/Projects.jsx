import { useEffect, useRef, useState } from 'react'
import { content } from '../content.js'
import { animationConfig } from '../animationConfig.js'
import RevealSection from './RevealSection.jsx'
import AnimationFpsMeter from './AnimationFpsMeter.jsx'

function Projects() {
  const trackRef = useRef(null)
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false, frame: 0, nextScroll: 0 })
  const [activeIndex, setActiveIndex] = useState(0)
  const [hasInteracted, setHasInteracted] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    const updateActiveSlide = () => {
      const slide = track.querySelector('.project-slide')
      if (!slide) return
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
      const slideSpan = slide.getBoundingClientRect().width + gap
      if (!slideSpan) return
      const nextIndex = Math.round(track.scrollLeft / slideSpan)
      setActiveIndex(Math.max(0, Math.min(content.projects.items.length - 1, nextIndex)))
    }

    track.addEventListener('scroll', updateActiveSlide, { passive: true })
    updateActiveSlide()
    return () => track.removeEventListener('scroll', updateActiveSlide)
  }, [])

  useEffect(() => () => {
    if (dragRef.current.frame) window.cancelAnimationFrame(dragRef.current.frame)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    const handlePointerMove = (event) => {
      if (!dragRef.current.active || !trackRef.current) return
      const distance = event.clientX - dragRef.current.startX
      if (Math.abs(distance) > animationConfig.carousel.dragThreshold) dragRef.current.moved = true
      dragRef.current.nextScroll = dragRef.current.startScroll - distance
      scheduleDragScroll()
    }
    const finishPointerInteraction = () => {
      if (!dragRef.current.active) return
      dragRef.current.active = false
      track.classList.remove('is-dragging')
    }

    track.addEventListener('pointermove', handlePointerMove, { passive: true })
    track.addEventListener('pointerup', finishPointerInteraction, { passive: true })
    track.addEventListener('pointercancel', finishPointerInteraction, { passive: true })
    track.addEventListener('pointerleave', finishPointerInteraction, { passive: true })
    return () => {
      track.removeEventListener('pointermove', handlePointerMove)
      track.removeEventListener('pointerup', finishPointerInteraction)
      track.removeEventListener('pointercancel', finishPointerInteraction)
      track.removeEventListener('pointerleave', finishPointerInteraction)
    }
  }, [])

  function scheduleDragScroll() {
    if (dragRef.current.frame) return
    dragRef.current.frame = window.requestAnimationFrame(() => {
      dragRef.current.frame = 0
      if (trackRef.current) trackRef.current.scrollLeft = dragRef.current.nextScroll
    })
  }

  function handlePointerDown(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const track = trackRef.current
    if (!track) return
    dragRef.current = { ...dragRef.current, active: true, startX: event.clientX, startScroll: track.scrollLeft, moved: false }
    track.classList.add('is-dragging')
    setHasInteracted(true)
  }

  function handleSlideClick(event) {
    if (dragRef.current.moved) {
      event.preventDefault()
      event.stopPropagation()
      dragRef.current.moved = false
    }
  }

  function scrollToSlide(index) {
    const track = trackRef.current
    const slide = track?.querySelector('.project-slide')
    if (!track || !slide) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const scrollOptions = {
      left: Math.max(0, Math.min(index, content.projects.items.length - 1)) * (slide.getBoundingClientRect().width + gap),
      behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ? 'auto' : 'smooth',
    }
    if (typeof track.scrollTo === 'function') track.scrollTo(scrollOptions)
    else track.scrollLeft = scrollOptions.left
    setHasInteracted(true)
  }

  function handleKeyDown(event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    scrollToSlide(activeIndex + (event.key === 'ArrowRight' ? 1 : -1))
  }

  return <RevealSection animate={false} className="content-section projects-section" id="projects" aria-labelledby="projects-heading">
    <p className="section-kicker">{content.sectionNumbers.projects}</p>
    <h2 id="projects-heading">{content.projects.heading}</h2>
    <div className="project-carousel-shell">
      <div className="project-carousel-toolbar">
        <span className="project-carousel-counter" aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} / {String(content.projects.items.length).padStart(2, '0')}</span>
        <span className={`project-carousel-hint${hasInteracted ? ' is-hidden' : ''}`}>{content.projects.dragHint}</span>
        <div className="project-carousel-controls">
          <button type="button" aria-label={content.projects.previousLabel} onClick={() => scrollToSlide(activeIndex - 1)}>←</button>
          <button type="button" aria-label={content.projects.nextLabel} onClick={() => scrollToSlide(activeIndex + 1)}>→</button>
        </div>
      </div>
      <div
        className="project-carousel-track"
        ref={trackRef}
        tabIndex="0"
        role="region"
        aria-label={content.projects.carouselLabel}
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
      >
        {content.projects.items.map((project, index) => <a
          className="project-slide"
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name}, ${content.projects.openLabel}`}
          onClick={handleSlideClick}
          key={project.name}
        >
          <span className="project-slide-number">{String(index + 1).padStart(2, '0')}</span>
          <span className="project-language">{project.language}</span>
          <span className="project-slide-name">{project.name}</span>
          <span className="project-slide-description">{project.description}</span>
          <span className="project-built-with"><span>{content.projects.builtWithLabel}</span>{project.tech.map((technology) => <span key={technology}>{technology}</span>)}</span>
          <span className="project-slide-link-label">{content.projects.openLabel} <span className="project-slide-arrow" aria-hidden="true">↗</span></span>
        </a>)}
      </div>
    </div>
    <AnimationFpsMeter />
  </RevealSection>
}

export default Projects
