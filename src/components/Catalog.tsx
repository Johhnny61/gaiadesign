import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Section } from './Section'
import { CatalogSlide } from './CatalogSlide'
import { siteConfig } from '../config/site'
import { luxuryTransitionSlow } from '../motion/easing'

export function Catalog() {
  const { catalog, products } = siteConfig

  return (
    <Section id="catalog" className="bg-gaia-black">
      <div className="relative flex h-full flex-col">
        {products.length > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ ...luxuryTransitionSlow, delay: 0.2 }}
            className="pointer-events-none absolute inset-x-0 top-24 z-10 text-center font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-gaia-white/50 md:top-28"
          >
            {catalog.scrollHint}
          </motion.p>
        )}

        <div
          data-catalog-scroll
          className={[
            'flex h-full w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden',
            'scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          ].join(' ')}
          style={{ touchAction: 'pan-x pan-y' }}
        >
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group relative h-full w-full shrink-0 snap-center snap-always"
              draggable={false}
            >
              <CatalogSlide
                title={product.title}
                subtitle={product.subtitle}
                image={product.coverImage}
                catalogLabel={catalog.label}
              />
              <span className="absolute inset-x-0 bottom-24 text-center font-sans text-[10px] uppercase tracking-[0.25em] text-gaia-white/0 transition-all duration-500 group-hover:text-gaia-white/70 md:bottom-28">
                {catalog.openProduct}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  )
}
