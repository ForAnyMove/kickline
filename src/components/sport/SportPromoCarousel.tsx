import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { SportPromoCard } from '@/types/sport'

interface SportPromoCarouselProps {
  cards: SportPromoCard[]
}

export function SportPromoCarousel({ cards }: SportPromoCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeDot, setActiveDot] = useState(0)

  const scrollToCard = (index: number) => {
    setActiveDot(index)
    const track = trackRef.current
    if (!track) return
    const child = track.children[index] as HTMLElement | undefined
    if (child) {
      track.scrollTo({ left: child.offsetLeft, behavior: 'smooth' })
    }
  }

  return (
    <section aria-label="Sport promotions">
      <div
        ref={trackRef}
        className="no-scrollbar flex gap-3 overflow-x-auto scroll-smooth"
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className="relative h-[176px] w-[300px] shrink-0 overflow-hidden rounded-[10px] bg-banner-deep sm:w-[356px]"
          >
            <img
              src={card.imageUrl}
              alt={`${card.titleHighlight} ${card.titleRest ?? ''}`.trim()}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
            />

            <div className="relative z-10 flex h-full max-w-[60%] flex-col justify-between p-4">
              <div>
                <h2 className="text-[18px] font-extrabold leading-[1.1] tracking-tight">
                  <span className="block text-brand-gold">
                    {card.titleHighlight}
                  </span>
                  {card.titleRest && (
                    <span className="block text-white">{card.titleRest}</span>
                  )}
                </h2>
                <p className="mt-1.5 text-[11px] leading-snug text-brand-cyan">
                  {card.subtitle}
                </p>
              </div>

              <div>
                <Link
                  to={card.ctaPath}
                  className="inline-flex h-8 items-center justify-center rounded-[6px] bg-brand-yellow px-3.5 text-xs font-semibold text-text-primary transition hover:bg-brand-yellow-hover"
                >
                  {card.ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="mt-3 flex items-center justify-center gap-1.5">
        {cards.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            aria-label={`Promo slide ${idx + 1}`}
            onClick={() => scrollToCard(idx)}
            className={[
              'h-2 cursor-pointer rounded-full transition-all',
              activeDot === idx
                ? 'w-5 bg-brand-yellow'
                : 'w-2 bg-border-strong hover:bg-text-subtle',
            ].join(' ')}
          />
        ))}
      </div>
    </section>
  )
}
