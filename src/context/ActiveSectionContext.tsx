import { createContext, useContext, useEffect, useState } from 'react'
import { useLenis } from 'lenis/react'
import { getSectionTheme, type SectionTheme } from '../data/sections'
import { SECTION_SELECTOR } from '../utils/scroll'

interface ActiveSectionContextValue {
  activeSection: string
  theme: SectionTheme
}

const ActiveSectionContext = createContext<ActiveSectionContextValue>({
  activeSection: 'hero',
  theme: 'dark',
})

function resolveActiveSection(scroll: number): string {
  const sections = document.querySelectorAll<HTMLElement>(SECTION_SELECTOR)
  let activeId = 'hero'

  sections.forEach((section) => {
    if (scroll >= section.offsetTop - window.innerHeight * 0.45) {
      activeId = section.id
    }
  })

  return activeId
}

export function ActiveSectionProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState('hero')
  const lenis = useLenis()

  useLenis(({ scroll }) => {
    setActiveSection(resolveActiveSection(scroll))
  })

  useEffect(() => {
    if (!lenis) return
    setActiveSection(resolveActiveSection(lenis.scroll))
  }, [lenis])

  const theme = getSectionTheme(activeSection)

  return (
    <ActiveSectionContext.Provider value={{ activeSection, theme }}>
      {children}
    </ActiveSectionContext.Provider>
  )
}

export function useActiveSection() {
  return useContext(ActiveSectionContext)
}
