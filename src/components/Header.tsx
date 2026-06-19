import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../config/site'
import { scrollToSection, scrollToTop } from '../utils/scroll'
import { useActiveSection } from '../context/ActiveSectionContext'
import { luxuryTransitionFast } from '../motion/easing'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { brand, nav } = siteConfig
  const { theme } = useActiveSection()
  const isLight = theme === 'light'

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false)
    if (sectionId === 'hero') {
      scrollToTop()
      return
    }
    scrollToSection(sectionId)
  }

  const logoClass = isLight
    ? 'text-gaia-black hover:opacity-70'
    : 'text-gaia-white hover:opacity-70'

  const linkClass = isLight
    ? 'text-gaia-black/60 hover:text-gaia-black'
    : 'text-gaia-white/70 hover:text-gaia-white'

  const iconClass = isLight ? 'text-gaia-black' : 'text-gaia-white'

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto mx-auto flex h-16 max-w-7xl items-center justify-between px-6 transition-colors duration-500 md:h-20 md:px-10">
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className={`font-serif text-lg tracking-[0.15em] transition-colors duration-500 md:text-xl ${logoClass}`}
          aria-label={nav.homeAria}
        >
          {brand.name}
        </button>

        <nav className="hidden items-center gap-8 lg:flex" aria-label={nav.mainAria}>
          {nav.items.slice(1, -1).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-500 ${linkClass}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className={`flex h-10 w-10 items-center justify-center transition-colors duration-500 lg:hidden ${iconClass}`}
          aria-label={isOpen ? nav.closeMenu : nav.openMenu}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} strokeWidth={1} /> : <Menu size={22} strokeWidth={1} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={luxuryTransitionFast}
            className={`pointer-events-auto fixed inset-0 top-16 backdrop-blur-sm lg:hidden ${
              isLight ? 'bg-gaia-white/95' : 'bg-gaia-black/95'
            }`}
          >
            <nav className="flex flex-col items-center gap-8 pt-16" aria-label={nav.mobileAria}>
              {nav.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`font-sans text-sm font-medium uppercase tracking-[0.3em] transition-colors duration-500 ${linkClass}`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
