import { describe, expect, it } from 'vitest'
import { animationConfig } from './animationConfig.js'

describe('animation configuration', () => {
  it('keeps the intro and reveal within the requested caps', () => {
    expect(animationConfig.intro.maxDuration).toBeLessThanOrEqual(2)
    expect(animationConfig.reveal.duration + animationConfig.reveal.maxStagger).toBeLessThanOrEqual(animationConfig.reveal.maxDuration)
    expect(animationConfig.frameGuard.minimumFps).toBeGreaterThanOrEqual(24)
  })
})
