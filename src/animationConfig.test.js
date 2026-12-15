import { describe, expect, it } from 'vitest'
import { animationConfig } from './animationConfig.js'

describe('animation configuration', () => {
  it('keeps the intro and reveal within the requested caps', () => {
    expect(animationConfig.intro.maxDuration).toBeLessThanOrEqual(5)
    expect(animationConfig.intro.targetDuration).toBeCloseTo(3)
    expect(animationConfig.intro.headlineDelay + animationConfig.intro.headlineDuration).toBeLessThanOrEqual(1.2)
    expect(animationConfig.reveal.duration + animationConfig.reveal.maxStagger).toBeLessThanOrEqual(2)
    expect(animationConfig.frameGuard.minimumFps).toBeGreaterThanOrEqual(24)
  })
})
