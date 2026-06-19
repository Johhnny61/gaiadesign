import { motion } from 'framer-motion'
import { Section } from './Section'
import { siteConfig } from '../config/site'
import { luxuryTransitionSlow } from '../motion/easing'

export function About() {
  const { about } = siteConfig

  return (
    <Section id="about" className="bg-gaia-white text-gaia-black">
      <div className="flex h-full flex-col lg:flex-row">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={luxuryTransitionSlow}
          className="relative h-2/5 w-full lg:h-full lg:w-1/2"
        >
          <img
            src={about.image}
            alt={about.imageAlt}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gaia-black/10" />
        </motion.div>

        <div className="flex h-3/5 w-full items-center lg:h-full lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...luxuryTransitionSlow, delay: 0.12 }}
            className="px-8 py-10 md:px-16 lg:px-20"
          >
            <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-gaia-gray-500">
              {about.label}
            </p>

            <h2 className="font-serif text-3xl font-medium leading-tight md:text-4xl lg:text-5xl">
              {about.titleLine1}
              <br />
              {about.titleLine2}
            </h2>

            <div className="my-8 h-px w-12 bg-gaia-black/20" />

            <p className="max-w-md font-sans text-sm font-light leading-relaxed text-gaia-gray-700 md:text-base">
              {about.text1}
            </p>

            <p className="mt-4 max-w-md font-sans text-sm font-light leading-relaxed text-gaia-gray-500 md:text-base">
              {about.text2}
            </p>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
