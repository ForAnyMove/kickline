import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { PromotionItem } from '@/types/casino'

interface PromotionsSectionProps {
  promotions: PromotionItem[]
}

export function PromotionsSection({ promotions }: PromotionsSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeDot, setActiveDot] = useState(0)

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el || el.children.length === 0) return
    const firstChild = el.children[0] as HTMLElement
    const step = firstChild.offsetWidth + 12
    if (step <= 0) return
    const index = Math.min(
      promotions.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step))
    )
    setActiveDot(index)
  }

  const scrollToCard = (idx: number) => {
    const el = scrollRef.current
    if (!el) return
    const child = el.children[idx] as HTMLElement | undefined
    if (child) {
      el.scrollTo({ left: child.offsetLeft, behavior: 'smooth' })
      setActiveDot(idx)
    }
  }

  return (
    <section aria-labelledby="promotions-heading">
      <h2
        id="promotions-heading"
        className="mb-3.5 text-[20px] font-bold tracking-tight text-text-primary"
      >
        Promotions
      </h2>

      {/* Mobile: horizontal snap-scroll | Desktop: 3-col grid */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth md:grid md:grid-cols-3 md:overflow-visible"
      >
        {promotions.map((promo) => (
          <div
            key={promo.id}
            className="relative h-[171px] w-[84%] shrink-0 snap-start overflow-hidden rounded-[10px] bg-gradient-to-r from-promo-start via-promo-mid to-promo-end shadow-xs sm:w-[68%] md:h-[192px] md:w-auto lg:h-[171px]"
          >
            {/* Background Artwork */}
            <img
              src={promo.imageUrl}
              alt={promo.title}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
            />

            {/* Text & CTA */}
            <div className="relative z-10 flex h-full max-w-[60%] flex-col justify-between p-4">
              <div>
                <h3 className="text-[15px] font-bold leading-snug text-white">
                  {promo.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  {promo.description}
                </p>
              </div>

              <div>
                <Link
                  to={promo.ctaPath}
                  className="inline-flex h-8 items-center justify-center rounded-[6px] bg-brand-yellow px-3.5 text-xs font-semibold text-text-primary transition hover:bg-brand-yellow-hover"
                >
                  {promo.ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Pagination Dots */}
      {promotions.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-1.5 md:hidden">
          {promotions.map((promo, idx) => {
            const isActive = idx === activeDot
            return (
              <button
                key={promo.id}
                type="button"
                aria-label={`Promotion ${idx + 1}`}
                onClick={() => scrollToCard(idx)}
                className={[
                  'h-1.5 cursor-pointer rounded-full transition-all',
                  isActive
                    ? 'w-5 bg-brand-yellow'
                    : 'w-1.5 bg-border-strong hover:bg-text-subtle',
                ].join(' ')}
              />
            )
          })}
        </div>
      )}
    </section>
  )
}
