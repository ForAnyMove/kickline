import { useQuery } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SvgIcon } from '@/components/ui/SvgIcon'
import { promotionsService } from '@/services/promotionsService'
import type {
  PromotionFilterId,
  PromotionOfferCard,
} from '@/types/promotions'

function PromoOfferGrid({
  title,
  items,
}: {
  title: string
  items: PromotionOfferCard[]
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeDot, setActiveDot] = useState(0)

  if (items.length === 0) return null

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el || el.children.length === 0) return
    const firstChild = el.children[0] as HTMLElement
    const step = firstChild.offsetWidth + 12 // card width + gap-3 (12px)
    if (step <= 0) return
    const index = Math.min(
      items.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step))
    )
    setActiveDot(index)
  }

  const scrollToCard = (index: number) => {
    const el = scrollRef.current
    if (!el) return
    const child = el.children[index] as HTMLElement | undefined
    if (child) {
      el.scrollTo({ left: child.offsetLeft, behavior: 'smooth' })
      setActiveDot(index)
    }
  }

  return (
    <section className="space-y-3.5">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[18px] font-bold text-text-primary">{title}</h2>
        <span className="hidden text-xs font-medium text-text-muted md:inline">
          {items.length} {items.length === 1 ? 'offer' : 'offers'}
        </span>
      </div>

      {/* Mobile: horizontal snap-scroll carousel | Tablet: 2-col | Desktop: 3-col */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth md:grid md:grid-cols-2 md:gap-4 md:overflow-visible lg:grid-cols-3"
      >
        {items.map((item) => (
          <article
            key={item.id}
            className="flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-[10px] border border-border-subtle bg-white shadow-2xs sm:w-[68%] md:w-auto"
          >
            {/* Top Banner Area (no dark scrim over image) */}
            <div className="relative flex h-[168px] flex-col justify-between overflow-hidden bg-banner-deep p-4">
              <img
                src={item.imageUrl}
                alt={`${item.titleHighlight} ${item.titleRest}`}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
              />

              <span className="relative z-10 inline-block w-fit rounded-[6px] border border-brand-cyan px-2.5 py-0.5 text-[11px] font-medium text-brand-cyan">
                {item.badge}
              </span>

              <h3 className="relative z-10 max-w-[65%] text-[20px] font-extrabold leading-[1.1] tracking-tight">
                <span className="block text-brand-gold">
                  {item.titleHighlight}
                </span>
                <span className="block text-white">{item.titleRest}</span>
              </h3>
            </div>

            {/* Bottom White Content */}
            <div className="flex flex-1 flex-col justify-between p-4">
              <p className="text-xs leading-relaxed text-text-body">
                {item.description}
              </p>

              <div className="pt-4">
                <Link
                  to={item.ctaPath}
                  className="inline-flex h-8 items-center justify-center rounded-[6px] bg-brand-yellow px-3.5 text-xs font-semibold text-text-primary transition hover:bg-brand-yellow-hover"
                >
                  {item.ctaLabel}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile Pagination Dots */}
      {items.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 pt-1 md:hidden">
          {items.map((item, idx) => {
            const isActive = idx === activeDot
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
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

export function PromotionsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['promotions-data'],
    queryFn: () => promotionsService.getPromotionsData(),
  })

  const [activeFilter, setActiveFilter] = useState<PromotionFilterId>('all')

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1200px] space-y-5 px-4 py-6">
        <div className="h-[60px] animate-pulse rounded-[10px] bg-border-subtle" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-[268px] animate-pulse rounded-[10px] bg-border-subtle"
            />
          ))}
        </div>
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-12 text-center">
        <p className="text-sm font-medium text-status-danger">
          Failed to load promotions.
        </p>
      </div>
    )
  }

  const filterCards = (cards: PromotionOfferCard[]) =>
    activeFilter === 'all'
      ? cards
      : cards.filter((c) => c.tags.includes(activeFilter))

  const sportItems = filterCards(data.sportPromotions)
  const casinoItems = filterCards(data.casinoPromotions)

  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 pt-5 pb-10">
      {/* Filter Bar */}
      <div className="overflow-hidden rounded-[10px] bg-navy-800 p-1.5 shadow-2xs md:p-0">
        <div className="grid w-full grid-cols-5 items-stretch md:flex">
          {data.filters.map((tab) => {
            const isActive = activeFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={[
                  'flex h-[52px] min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-[8px] px-1 text-[10px] font-medium transition md:h-[60px] md:min-w-[90px] md:rounded-none md:border-b-[3px] md:px-3 md:text-[11px]',
                  isActive
                    ? 'bg-brand-yellow text-text-primary md:border-brand-gold md:bg-navy-700 md:text-white'
                    : 'text-border-strong hover:bg-white/10 hover:text-white md:border-transparent',
                ].join(' ')}
              >
                <span
                  className={
                    isActive
                      ? 'text-text-primary md:text-brand-gold'
                      : 'text-border-strong'
                  }
                >
                  <SvgIcon name={tab.icon} className="h-5 w-5 md:h-6 md:w-6" />
                </span>
                <span className="max-w-full truncate">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Sport Promotions */}
      <PromoOfferGrid title="Sport Promotions" items={sportItems} />

      {/* Casino Promotions */}
      <PromoOfferGrid title="Casino Promotions" items={casinoItems} />

      {/* Disclaimer */}
      <p className="pt-2 text-xs text-text-muted">{data.disclaimer}</p>
    </div>
  )
}
