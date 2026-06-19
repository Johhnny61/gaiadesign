/** Luxury cubic-bezier — YSL cinematic feel */
export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const
export const LUXURY_EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)'

export const luxuryTransition = {
  duration: 0.9,
  ease: LUXURY_EASE,
} as const

export const luxuryTransitionSlow = {
  duration: 1.2,
  ease: LUXURY_EASE,
} as const

export const luxuryTransitionFast = {
  duration: 0.5,
  ease: LUXURY_EASE,
} as const

/** Easing-функция для Lenis scrollTo (cubic-bezier 0.22, 1, 0.36, 1) */
export function luxuryEaseFn(t: number): number {
  return cubicBezier(0.22, 1, 0.36, 1)(t)
}

function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1
  const bx = 3 * (x2 - x1) - cx
  const ax = 1 - cx - bx
  const cy = 3 * y1
  const by = 3 * (y2 - y1) - cy
  const ay = 1 - cy - by

  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t
  const sampleDerivativeX = (t: number) => (3 * ax * t + 2 * bx) * t + cx

  return (t: number): number => {
    if (t <= 0) return 0
    if (t >= 1) return 1

    let currentT = t
    for (let i = 0; i < 8; i++) {
      const x = sampleX(currentT) - t
      if (Math.abs(x) < 1e-6) break
      const dx = sampleDerivativeX(currentT)
      if (Math.abs(dx) < 1e-6) break
      currentT -= x / dx
    }

    return sampleY(currentT)
  }
}
