import { motion } from 'framer-motion'
import { GhostButton } from './GhostButton'
import { Section } from './Section'
import { siteConfig } from '../config/site'
import { scrollToSection } from '../utils/scroll'
import { luxuryTransitionSlow } from '../motion/easing'

export function Hero() {
  const { hero } = siteConfig

  return (
    <Section id="hero" className="flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${hero.image})` }}
        role="img"
        aria-label={hero.imageAlt}
      />

      <div className="absolute inset-0 bg-gaia-black/60" />

      <div className="relative z-10 px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...luxuryTransitionSlow, delay: 0.15 }}
          className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.4em] text-gaia-white/60"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...luxuryTransitionSlow, delay: 0.3 }}
          className="font-serif text-5xl font-medium tracking-wide text-gaia-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...luxuryTransitionSlow, delay: 0.45 }}
          className="mt-4 font-sans text-sm font-light uppercase tracking-[0.35em] text-gaia-white/70 md:text-base"
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...luxuryTransitionSlow, delay: 0.6 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
        >
          <GhostButton onClick={() => scrollToSection('catalog')}>{hero.btnCatalog}</GhostButton>
          <GhostButton onClick={() => scrollToSection('order')}>{hero.btnOrder}</GhostButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...luxuryTransitionSlow, delay: 0.9 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-10 w-px bg-gaia-white/40"
        />
      </motion.div>
    </Section>
  )
}
