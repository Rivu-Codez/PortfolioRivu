import { useCallback, useEffect, useRef, useState } from 'react'
import { animationConfig } from './animationConfig.js'
import { logAnimation } from './animationDebug.js'

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export function useAnimationGuard() {
  const reducedMotion = prefersReducedMotion()
  const [animationsEnabled, setAnimationsEnabled] = useState(() => !reducedMotion)
  const disabledRef = useRef(!animationsEnabled)
  const revealStartedRef = useRef(false)
  const diagnosticsLoggedRef = useRef(false)

  const disableAnimations = useCallback(() => {
    if (!disabledRef.current) {
      disabledRef.current = true
      logAnimation('all animations', 'frame-rate guard triggered; showing final states')
      setAnimationsEnabled(false)
    }
  }, [])

  useEffect(() => {
    if (!diagnosticsLoggedRef.current) {
      if (reducedMotion) {
        logAnimation('all animations', 'skipped: reduced-motion detected')
      } else {
        logAnimation('hero intro', 'played normally')
      }
      diagnosticsLoggedRef.current = true
    }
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
  }, [animationsEnabled, disableAnimations, reducedMotion])

  const notifyRevealStart = useCallback(() => {
    if (revealStartedRef.current || !animationsEnabled || typeof window === 'undefined') return
    revealStartedRef.current = true
    logAnimation('first section reveal', 'frame-rate measurement started')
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
