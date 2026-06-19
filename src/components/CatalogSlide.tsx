interface CatalogSlideProps {
  title: string
  subtitle: string
  image: string
  catalogLabel: string
}

export function CatalogSlide({ title, subtitle, image, catalogLabel }: CatalogSlideProps) {
  return (
    <div className="relative h-full w-full">
      <img src={image} alt={title} className="h-full w-full object-cover" draggable={false} />
      <div className="absolute inset-0 bg-gradient-to-t from-gaia-black/70 via-gaia-black/20 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 px-8 pb-16 md:px-16 md:pb-20">
        <p className="mb-2 font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-gaia-white/60">
          {catalogLabel}
        </p>
        <h3 className="font-serif text-4xl font-medium text-gaia-white md:text-5xl lg:text-6xl">{title}</h3>
        <p className="mt-3 max-w-md font-sans text-sm font-light text-gaia-white/70 md:text-base">{subtitle}</p>
      </div>
    </div>
  )
}
