import { useCallback, useEffect, useRef, useState } from 'react'
import { animationConfig } from './animationConfig.js'

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export function useAnimationGuard() {
  const [animationsEnabled, setAnimationsEnabled] = useState(() => !prefersReducedMotion())
  const disabledRef = useRef(!animationsEnabled)
  const revealStartedRef = useRef(false)

  const disableAnimations = useCallback(() => {
    if (!disabledRef.current) {
      disabledRef.current = true
      setAnimationsEnabled(false)
    }
  }, [])

  useEffect(() => {
    if (!animationsEnabled || typeof window === 'undefined') return undefined

    let frame = 0
    let startedAt = 0
    let previous = 0
    let frames = 0
    let longestFrame = 0
    const { sampleWindow, minimumAverageFps, minimumFps } = animationConfig.frameGuard

    const measure = (timestamp) => {
      // Vitest's synchronous RAF mock has no clock; stop sampling rather than recursing forever.
      if (frames >= 120) return
      if (!startedAt) startedAt = timestamp
      if (previous) longestFrame = Math.max(longestFrame, timestamp - previous)
      previous = timestamp
      frames += 1
      const elapsed = (timestamp - startedAt) / 1000
      const averageFps = elapsed > 0 ? (frames - 1) / elapsed : Infinity
      const lowestFps = longestFrame > 0 ? 1000 / longestFrame : Infinity

      if ((elapsed >= sampleWindow && (averageFps < minimumAverageFps || lowestFps < minimumFps)) || elapsed >= animationConfig.intro.maxDuration) {
        if (averageFps < minimumAverageFps || lowestFps < minimumFps) disableAnimations()
        return
      }
      frame = window.requestAnimationFrame(measure)
    }

    frame = window.requestAnimationFrame(measure)
    return () => window.cancelAnimationFrame(frame)
  }, [animationsEnabled, disableAnimations])

  const notifyRevealStart = useCallback(() => {
    if (revealStartedRef.current || !animationsEnabled || typeof window === 'undefined') return
    revealStartedRef.current = true
    let frame = 0
    let startedAt = 0
    let previous = 0
    let frames = 0
    let longestFrame = 0
    const { sampleWindow, minimumAverageFps, minimumFps } = animationConfig.frameGuard

    const measure = (timestamp) => {
      // Vitest's synchronous RAF mock has no clock; stop sampling rather than recursing forever.
      if (frames >= 120) return
      if (!startedAt) startedAt = timestamp
      if (previous) longestFrame = Math.max(longestFrame, timestamp - previous)
      previous = timestamp
      frames += 1
      const elapsed = (timestamp - startedAt) / 1000
      const averageFps = elapsed > 0 ? (frames - 1) / elapsed : Infinity
      const lowestFps = longestFrame > 0 ? 1000 / longestFrame : Infinity
      if (elapsed >= sampleWindow) {
        if (averageFps < minimumAverageFps || lowestFps < minimumFps) disableAnimations()
        return
      }
      frame = window.requestAnimationFrame(measure)
    }
    frame = window.requestAnimationFrame(measure)
    return () => window.cancelAnimationFrame(frame)
  }, [animationsEnabled, disableAnimations])

  return { animationsEnabled, notifyRevealStart }
}
