import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lightbulb, Ruler, Scissors, ShieldCheck, Truck } from 'lucide-react'
import { Section } from './Section'
import { siteConfig } from '../config/site'
import type { LucideIcon } from 'lucide-react'
import { luxuryTransitionSlow } from '../motion/easing'

const stepIcons: Record<string, LucideIcon> = {
  idea: Lightbulb,
  patterns: Ruler,
  sewing: Scissors,
  qc: ShieldCheck,
  delivery: Truck,
}

export function Process() {
  const [activeStep, setActiveStep] = useState(0)
  const { process } = siteConfig

  return (
    <Section id="process" className="bg-gaia-black">
      <div className="flex h-full flex-col justify-center px-6 py-20 md:px-16 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={luxuryTransitionSlow}
          className="mb-10 md:mb-14"
        >
          <p className="mb-2 font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-gaia-white/50">
            {process.label}
          </p>
          <h2 className="font-serif text-3xl font-medium text-gaia-white md:text-4xl lg:text-5xl">
            {process.title}
          </h2>
          <p className="mt-4 max-w-lg font-sans text-sm font-light leading-relaxed text-gaia-white/60 md:text-base">
            {process.description}
          </p>
        </motion.div>

        <div className="hidden lg:grid lg:grid-cols-5 lg:gap-0">
          {process.steps.map((step, index) => {
            const Icon = stepIcons[step.id]
            const isActive = index === activeStep

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(index)}
                className="group relative border-t border-gaia-white/10 px-4 py-6 text-left transition-colors hover:border-gaia-white/30"
              >
                <span
                  className={`font-serif text-2xl transition-colors ${
                    isActive ? 'text-gaia-white' : 'text-gaia-white/20'
                  }`}
                >
                  {step.number}
                </span>
                <div className="mt-4 flex items-center gap-2">
                  {Icon && (
                    <Icon
                      size={16}
                      strokeWidth={1}
                      className={isActive ? 'text-gaia-white' : 'text-gaia-white/30'}
                    />
                  )}
                  <h3
                    className={`font-sans text-xs font-medium uppercase tracking-[0.2em] ${
                      isActive ? 'text-gaia-white' : 'text-gaia-white/50'
                    }`}
                  >
                    {step.title}
                  </h3>
                </div>
                <motion.p
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0, height: isActive ? 'auto' : 0 }}
                  className="mt-3 overflow-hidden font-sans text-sm font-light leading-relaxed text-gaia-white/60"
                >
                  {step.description}
                </motion.p>
              </button>
            )
          })}
        </div>

        <div className="flex flex-col gap-0 lg:hidden">
          {process.steps.map((step, index) => {
            const Icon = stepIcons[step.id]
            const isActive = index === activeStep

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(index)}
                className="border-t border-gaia-white/10 py-5 text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-xl text-gaia-white/30">{step.number}</span>
                    <div className="flex items-center gap-2">
                      {Icon && <Icon size={14} strokeWidth={1} className="text-gaia-white/50" />}
                      <h3 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-gaia-white">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                </div>
                <motion.div
                  initial={false}
                  animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 pl-12 font-sans text-sm font-light text-gaia-white/60">
                    {step.description}
                  </p>
                </motion.div>
              </button>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
