import { useRef } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import type { SectionProps } from '../types'

const SECTION_INDEX_BY_ID: Record<string, number> = {
  hero: 0,
  about: 1,
  catalog: 2,
  order: 3,
  process: 4,
  footer: 5,
}

/**
 * Sticky-stack секция + YSL fade-and-scale на inner wrapper.
 * Transform только на motion.div — sticky на <section> не ломается.
 */
export function Section({ id, index, children, className = '' }: SectionProps) {
  const containerRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const sectionIndex = index ?? SECTION_INDEX_BY_ID[id] ?? 0

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3])
  const y = useTransform(scrollYProgress, [0, 1], [0, 50])

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const el = contentRef.current
    if (!el) return
    el.style.pointerEvents = progress > 0.01 ? 'none' : 'auto'
  })

  return (
    <section
      ref={containerRef}
      id={id}
      className={`section-screen relative overflow-hidden ${className}`}
      style={{ zIndex: sectionIndex + 1 }}
    >
      <motion.div
        ref={contentRef}
        className="relative h-full w-full origin-top"
        style={{
          scale,
          opacity,
          y,
          z: 0,
          willChange: 'transform, opacity',
          transformOrigin: 'top center',
          backfaceVisibility: 'hidden',
          WebkitFontSmoothing: 'antialiased',
        }}
      >
        {children}
      </motion.div>
    </section>
  )
}
