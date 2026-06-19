import { motion } from 'framer-motion'
import { Section } from './Section'
import { siteConfig } from '../config/site'
import { scrollToSection } from '../utils/scroll'
import { luxuryTransitionSlow } from '../motion/easing'

export function Footer() {
  const { brand, footer, nav } = siteConfig

  return (
    <Section id="footer" className="bg-gaia-gray-900">
      <div className="flex h-full flex-col justify-between px-6 py-16 md:px-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={luxuryTransitionSlow}
        >
          <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-gaia-white/40">
            {footer.contactLabel}
          </p>
          <a
            href={`mailto:${footer.email}`}
            className="block font-serif text-3xl font-medium text-gaia-white transition-opacity hover:opacity-70 sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {footer.email}
          </a>
          <a
            href={footer.phoneHref}
            className="mt-3 block font-serif text-2xl font-medium text-gaia-white/70 transition-opacity hover:text-gaia-white sm:text-3xl md:text-4xl"
          >
            {footer.phone}
          </a>
        </motion.div>

        <div className="my-10 grid gap-10 border-t border-gaia-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-gaia-white/40">
              {footer.navLabel}
            </p>
            <nav className="flex flex-col gap-3">
              {nav.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="w-fit font-sans text-sm text-gaia-white/60 transition-colors hover:text-gaia-white"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-gaia-white/40">
              {footer.addressLabel}
            </p>
            <p className="font-sans text-sm font-light leading-relaxed text-gaia-white/60">
              {footer.addressLine1}
              <br />
              {footer.addressLine2}
            </p>
          </div>

          <div>
            <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-gaia-white/40">
              {footer.docsLabel}
            </p>
            <a
              href={footer.privacyUrl}
              className="block font-sans text-sm text-gaia-white/60 transition-colors hover:text-gaia-white"
            >
              {footer.privacyText}
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-gaia-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-serif text-lg tracking-[0.15em] text-gaia-white">{brand.name}</p>
          <p className="font-sans text-xs text-gaia-white/30">
            © {new Date().getFullYear()} {brand.name}. {footer.copyright}
          </p>
        </div>
      </div>
    </Section>
  )
}
