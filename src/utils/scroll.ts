import type Lenis from 'lenis'
import { luxuryEaseFn } from '../motion/easing'

export const SECTION_SELECTOR = 'main > section[id]'

const SNAP_DURATION = 1.25

let lenisInstance: Lenis | null = null

export interface PageScrollApi {
  goTo: (index: number) => void
  getCurrentIndex: () => number
}

let pageScrollApi: PageScrollApi | null = null

export function setLenisInstance(instance: Lenis | null): void {
  lenisInstance = instance
}

export function setPageScrollApi(api: PageScrollApi | null): void {
  pageScrollApi = api
}

export function getSections(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(SECTION_SELECTOR))
}

export function getSectionIndex(sectionId: string): number {
  return getSections().findIndex((section) => section.id === sectionId)
}

/** Числовой scrollTop секции — надёжно работает со sticky (в отличие от scrollTo(element)) */
export function getSectionScrollTop(index: number): number {
  const sections = getSections()
  return sections[index]?.offsetTop ?? 0
}

export function getIndexFromScroll(scroll: number): number {
  const sections = getSections()
  if (sections.length === 0) return 0

  let nearestIndex = 0
  let nearestDistance = Infinity

  sections.forEach((section, index) => {
    const distance = Math.abs(scroll - section.offsetTop)
    if (distance < nearestDistance) {
      nearestDistance = distance
      nearestIndex = index
    }
  })

  return nearestIndex
}

/** Плавная прокрутка к секции — строго одна «страница» */
export function scrollToSection(sectionId: string): void {
  const index = getSectionIndex(sectionId)

  if (pageScrollApi && index >= 0) {
    pageScrollApi.goTo(index)
    return
  }

  if (index < 0 || !lenisInstance) return

  lenisInstance.scrollTo(getSectionScrollTop(index), {
    duration: SNAP_DURATION,
    easing: luxuryEaseFn,
    lock: true,
    force: true,
  })
}

/** Прокрутка к первой секции (hero) */
export function scrollToTop(): void {
  scrollToSection('hero')
}
