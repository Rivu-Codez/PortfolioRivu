import { useEffect, useState } from 'react'
import { content } from '../content.js'

function AnimationFpsMeter() {
  const [stats, setStats] = useState({ fps: 0, minimum: 0, slowFrames: 0 })

  useEffect(() => {
    if (!import.meta.env.DEV || !new URLSearchParams(window.location.search).has('debugFps')) return undefined

    const simulateLoad = new URLSearchParams(window.location.search).has('debugLoad')
    const samples = []
    let frame = 0
    let lastTime = 0

    const measure = (time) => {
      if (simulateLoad) {
        const loadStart = performance.now()
        const loadDuration = 8 + Math.random() * 4
        while (performance.now() - loadStart < loadDuration) {}
      }

      if (lastTime) {
        samples.push({ time, duration: time - lastTime })
        const cutoff = time - 3000
        while (samples.length && samples[0].time < cutoff) samples.shift()
        const fpsValues = samples.map(({ duration }) => 1000 / Math.max(duration, 0.1))
        const average = fpsValues.reduce((sum, value) => sum + value, 0) / fpsValues.length
        setStats({
          fps: Math.round(average),
          minimum: Math.round(Math.min(...fpsValues)),
        slowFrames: samples.filter(({ duration }) => duration > 1000 / 24).length,
        })
      }

      lastTime = time
      frame = window.requestAnimationFrame(measure)
    }

    frame = window.requestAnimationFrame(measure)
    return () => window.cancelAnimationFrame(frame)
  }, [])

  if (!import.meta.env.DEV || !new URLSearchParams(window.location.search).has('debugFps')) return null

  const labels = content.projects
  return <aside className="fps-meter" aria-label={labels.fpsMonitorLabel}>
    <strong>{labels.fpsMonitorTitle}</strong>
    <span>{labels.fpsLiveLabel}: {stats.fps || '—'}</span>
    <span>{labels.fpsMinimumLabel}: {stats.minimum || '—'}</span>
    <span>{stats.slowFrames ? `${labels.fpsSlowFramesLabel}: ${stats.slowFrames}` : labels.fpsNoSlowFrames}</span>
  </aside>
}

export default AnimationFpsMeter
