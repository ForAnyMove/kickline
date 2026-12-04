import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { HeroOffer } from '@/types/casino'

interface HeroCarouselProps {
  offers: HeroOffer[]
}

export function HeroCarousel({ offers }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (offers.length <= 1) return
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % offers.length)
    }, 6000)
    return () => window.clearTimeout(timer)
  }, [offers.length, activeIndex])

  if (offers.length === 0) return null

  const current = offers[activeIndex]

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + offers.length) % offers.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % offers.length)
  }

  return (
    <section aria-label="Featured offers" className="-mx-4 sm:mx-0">
      <div className="relative h-[200px] w-full overflow-hidden rounded-none bg-gradient-to-r from-hero-start via-hero-mid to-hero-end shadow-sm sm:h-[280px] sm:rounded-[12px] md:h-[320px] lg:h-[384px]">
        {/* Background Slide Image */}
        <img
          src={current.imageUrl}
          alt={current.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Slide Content */}
        <div className="relative z-10 flex h-full items-center px-4 sm:px-10 lg:px-14">
          <div className="max-w-[480px] space-y-2 sm:space-y-3 lg:space-y-4">
            <span className="inline-block rounded-[6px] border border-brand-cyan bg-transparent px-2.5 py-0.5 text-[10px] font-medium text-brand-cyan sm:px-3 sm:py-1 sm:text-xs">
              {current.tag}
            </span>

            <h1 className="text-[22px] font-extrabold leading-[1.08] tracking-tight sm:text-[32px] lg:text-[42px]">
              <span className="block whitespace-nowrap text-brand-gold">
                {current.titleHighlight}
              </span>
              <span className="block text-white">{current.title}</span>
            </h1>

            <p className="hidden max-w-[420px] text-sm leading-relaxed text-brand-cyan sm:block sm:text-[15px]">
              {current.subtitle}
            </p>

            <div className="hidden pt-1 sm:block">
              <Link
                to={current.ctaPath}
                className="inline-flex h-[44px] items-center justify-center rounded-[8px] bg-brand-yellow px-5 text-sm font-semibold text-text-primary transition hover:bg-brand-yellow-hover"
              >
                {current.ctaLabel}
              </Link>
            </div>
          </div>
        </div>

        {/* Prev / Next Controls */}
        {offers.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous banner"
              className="absolute left-2.5 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/30 text-white/90 transition hover:bg-black/50 sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next banner"
              className="absolute right-2.5 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/30 text-white/90 transition hover:bg-black/50 sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Pagination Dots */}
      {offers.length > 1 && (
        <div className="mt-2 flex items-center justify-center gap-1.5 sm:mt-4">
          {offers.map((offer, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={offer.id}
                type="button"
                aria-label={`Banner ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={[
                  'h-2 cursor-pointer rounded-full transition-all',
                  isActive
                    ? 'w-6 bg-brand-yellow'
                    : 'w-2 bg-border-strong hover:bg-text-subtle',
                ].join(' ')}
              />
            )
          })}
        </div>
      )}
    </section>
  )
}
