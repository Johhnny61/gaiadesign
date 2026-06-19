import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { siteConfig } from '../config/site'
import { findProduct } from '../data/products'
import { GhostButton } from '../components/GhostButton'
import { luxuryTransitionSlow } from '../motion/easing'
import { motion } from 'framer-motion'

export function ProductPage() {
  const { productId } = useParams<{ productId: string }>()
  const navigate = useNavigate()
  const { brand, products, productPage } = siteConfig
  const product = productId ? findProduct(productId, products) : undefined
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [productId])

  useEffect(() => {
    setActiveImage(0)
  }, [productId])

  if (!product) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-gaia-black px-6 text-center text-gaia-white">
        <p className="font-serif text-3xl">{productPage.notFound}</p>
        <Link to="/" className="mt-8 font-sans text-sm uppercase tracking-[0.2em] text-gaia-white/70 hover:text-gaia-white">
          {productPage.backHome}
        </Link>
      </div>
    )
  }

  const handleOrder = () => {
    navigate('/#order')
  }

  return (
    <div className="min-h-dvh bg-gaia-white text-gaia-black">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-gaia-black/10 bg-gaia-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20">
          <Link
            to="/"
            className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-gaia-black/70 transition-colors hover:text-gaia-black"
          >
            <ArrowLeft size={16} strokeWidth={1} />
            {productPage.back}
          </Link>
          <span className="font-serif text-lg tracking-[0.15em]">{brand.name}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20 pt-24 md:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={luxuryTransitionSlow}
        >
          <div className="relative mb-4 aspect-[4/5] w-full overflow-hidden bg-gaia-gray-100 md:aspect-[16/10]">
            <img
              src={product.images[activeImage] ?? product.coverImage}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div
            data-lenis-prevent
            className="mb-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {product.images.map((image, index) => (
              <button
                key={`${product.id}-${index}`}
                type="button"
                onClick={() => setActiveImage(index)}
                className={[
                  'h-20 w-16 shrink-0 overflow-hidden border transition-colors md:h-24 md:w-20',
                  index === activeImage ? 'border-gaia-black' : 'border-gaia-gray-300 opacity-70 hover:opacity-100',
                ].join(' ')}
              >
                <img src={image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          <p className="mb-2 font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-gaia-gray-500">
            {productPage.label}
          </p>
          <h1 className="font-serif text-4xl font-medium md:text-5xl lg:text-6xl">{product.title}</h1>
          <p className="mt-3 font-sans text-base text-gaia-gray-500 md:text-lg">{product.subtitle}</p>
          <div className="my-8 h-px w-12 bg-gaia-black/20" />
          <p className="max-w-2xl font-sans text-sm font-light leading-relaxed text-gaia-gray-700 md:text-base">
            {product.description}
          </p>

          <div className="mt-12">
            <GhostButton
              onClick={handleOrder}
              className="!border-gaia-black/80 !text-gaia-black hover:!bg-gaia-black hover:!text-gaia-white"
            >
              {productPage.order}
            </GhostButton>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
