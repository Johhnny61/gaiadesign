import { useEffect, useRef } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import type { LenisRef } from 'lenis/react'
import { cancelFrame, frame } from 'framer-motion'
import { PageScroll } from './PageScroll'
import { setLenisInstance } from '../utils/scroll'

interface SmoothScrollProps {
  children: React.ReactNode
}

function LenisBridge() {
  const lenis = useLenis()

  useEffect(() => {
    setLenisInstance(lenis ?? null)
    return () => setLenisInstance(null)
  }, [lenis])

  return null
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    function update({ timestamp }: { timestamp: number }) {
      lenisRef.current?.lenis?.raf(timestamp)
    }

    frame.update(update, true)
    return () => cancelFrame(update)
  }, [])

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        autoRaf: false,
        duration: 1.25,
        lerp: 0.14,
        smoothWheel: false,
        syncTouch: true,
        touchMultiplier: 1,
        wheelMultiplier: 0,
      }}
    >
      {children}
      <LenisBridge />
      <PageScroll />
    </ReactLenis>
  )
}
