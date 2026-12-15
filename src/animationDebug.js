export function animationDebugEnabled() {
  return import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debugAnimations')
}

export function logAnimation(name, message) {
  if (animationDebugEnabled()) console.info(`[animations] ${name}: ${message}`)
}
