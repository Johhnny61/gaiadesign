import { useEffect, useRef } from 'react'
import { useLenis } from 'lenis/react'
import { luxuryEaseFn } from '../motion/easing'
import {
  getIndexFromScroll,
  getSectionScrollTop,
  getSections,
  setPageScrollApi,
  type PageScrollApi,
} from '../utils/scroll'

const SNAP_DURATION = 1.2
/** 1.2s анимация + 400ms «зона смерти» инерции трекпада */
const LOCK_MS = 1600
const MIN_WHEEL_DELTA = 8
const MIN_TOUCH_DELTA = 50

/** Один жест колеса / свайпа = ровно одна секция */
export function PageScroll() {
  const lenis = useLenis()
  const isAnimating = useRef(false)
  const currentIndex = useRef(0)
  const unlockTimer = useRef<number | undefined>(undefined)
  const touchStartY = useRef(0)
  const touchStartX = useRef(0)

  useEffect(() => {
    if (!lenis) return

    const shouldIgnoreTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false
      return Boolean(target.closest('[data-lenis-prevent]'))
    }

    const isCatalogScrollTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false
      return Boolean(target.closest('[data-catalog-scroll]'))
    }

    const isCatalogHorizontalWheel = (
      target: EventTarget | null,
      deltaX: number,
      deltaY: number,
    ) => {
      if (!isCatalogScrollTarget(target)) return false
      return Math.abs(deltaX) > Math.abs(deltaY)
    }

    const syncCurrentIndex = () => {
      currentIndex.current = getIndexFromScroll(lenis.scroll)
    }

    const scheduleUnlock = () => {
      window.clearTimeout(unlockTimer.current)
      unlockTimer.current = window.setTimeout(() => {
        isAnimating.current = false
        syncCurrentIndex()
      }, LOCK_MS)
    }

    const scrollToIndex = (index: number): boolean => {
      const sections = getSections()
      if (index < 0 || index >= sections.length) return false

      currentIndex.current = index
      isAnimating.current = true
      window.clearTimeout(unlockTimer.current)

      // Числовой offsetTop — sticky ломает scrollTo(HTMLElement) при скролле вверх
      lenis.scrollTo(getSectionScrollTop(index), {
        duration: SNAP_DURATION,
        easing: luxuryEaseFn,
        lock: true,
        force: true,
      })

      scheduleUnlock()
      return true
    }

    const step = (direction: 1 | -1) => {
      if (isAnimating.current) return

      const sections = getSections()
      if (sections.length === 0) return

      if (!isAnimating.current) {
        syncCurrentIndex()
      }

      const nextIndex = Math.max(
        0,
        Math.min(sections.length - 1, currentIndex.current + direction),
      )

      if (nextIndex === currentIndex.current) return

      scrollToIndex(nextIndex)
    }

    const api: PageScrollApi = {
      goTo: (index: number) => {
        window.clearTimeout(unlockTimer.current)
        isAnimating.current = false
        scrollToIndex(index)
      },
      getCurrentIndex: () => currentIndex.current,
    }

    setPageScrollApi(api)
    syncCurrentIndex()

    const onWheel = (e: WheelEvent) => {
      if (shouldIgnoreTarget(e.target)) return
      if (isCatalogHorizontalWheel(e.target, e.deltaX, e.deltaY)) return

      e.preventDefault()

      if (isAnimating.current) return
      if (Math.abs(e.deltaY) < MIN_WHEEL_DELTA) return

      step(e.deltaY > 0 ? 1 : -1)
    }

    const onTouchStart = (e: TouchEvent) => {
      if (shouldIgnoreTarget(e.target)) return

      touchStartY.current = e.touches[0]?.clientY ?? 0
      touchStartX.current = e.touches[0]?.clientX ?? 0
    }

    const onTouchMove = (e: TouchEvent) => {
      if (shouldIgnoreTarget(e.target)) return
      if (isCatalogScrollTarget(e.target)) return

      e.preventDefault()
    }

    const onTouchEnd = (e: TouchEvent) => {
      if (shouldIgnoreTarget(e.target)) return
      if (isCatalogScrollTarget(e.target)) return
      if (isAnimating.current) return

      const deltaY = touchStartY.current - (e.changedTouches[0]?.clientY ?? touchStartY.current)
      const deltaX = touchStartX.current - (e.changedTouches[0]?.clientX ?? touchStartX.current)

      if (Math.abs(deltaY) < MIN_TOUCH_DELTA) return
      if (Math.abs(deltaX) > Math.abs(deltaY)) return

      step(deltaY > 0 ? 1 : -1)
    }

    const nonPassive: AddEventListenerOptions = { passive: false }

    window.addEventListener('wheel', onWheel, nonPassive)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, nonPassive)
    window.addEventListener('touchend', onTouchEnd, nonPassive)

    return () => {
      window.removeEventListener('wheel', onWheel, nonPassive)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove, nonPassive)
      window.removeEventListener('touchend', onTouchEnd, nonPassive)
      window.clearTimeout(unlockTimer.current)
      setPageScrollApi(null)
    }
  }, [lenis])

  return null
}
