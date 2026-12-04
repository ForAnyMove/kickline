import { ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { GameCategory } from '@/types/casino'

interface GamesSectionProps {
  categories: GameCategory[]
}

export function GamesSection({ categories }: GamesSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeDot, setActiveDot] = useState(0)

  const columnsCount = Math.ceil(categories.length / 2)

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el || el.children.length === 0) return
    const firstChild = el.children[0] as HTMLElement
    const step = firstChild.offsetWidth + 12
    if (step <= 0) return
    const index = Math.min(
      columnsCount - 1,
      Math.max(0, Math.round(el.scrollLeft / step))
    )
    setActiveDot(index)
  }

  const scrollToColumn = (colIndex: number) => {
    const el = scrollRef.current
    if (!el || el.children.length === 0) return
    const firstChild = el.children[0] as HTMLElement
    const step = firstChild.offsetWidth + 12
    el.scrollTo({ left: colIndex * step, behavior: 'smooth' })
    setActiveDot(colIndex)
  }

  return (
    <section aria-labelledby="games-heading">
      <h2
        id="games-heading"
        className="mb-3.5 text-[20px] font-bold tracking-tight text-text-primary"
      >
        Games
      </h2>

      {/* Mobile: 2-row horizontal snap-scroll | Tablet & Desktop: 4-col grid */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="no-scrollbar grid snap-x snap-mandatory grid-flow-col grid-rows-2 auto-cols-[44%] gap-3 overflow-x-auto scroll-smooth pt-3 sm:auto-cols-[36%] md:grid-flow-row md:grid-rows-none md:grid-cols-4 md:overflow-visible"
      >
        {categories.map((category) => (
          <Link
            key={category.id}
            to={category.path}
            className="group relative block h-[104px] w-full snap-start overflow-visible rounded-[10px] bg-tile-blue shadow-xs transition-transform duration-200 hover:-translate-y-0.5 sm:h-[114px] md:h-[112px] lg:h-[128px] xl:h-[137px]"
          >
            {/* Rounded background & glow container */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[10px]">
              {/* Cyan radial glow centered in card */}
              <div className="game-tile-glow absolute inset-0" />
            </div>

            {/* Game Category Artwork: protrudes ~10% above top edge, flush at bottom, never overflows sides */}
            <img
              src={category.imageUrl}
              alt={category.title}
              className="pointer-events-none absolute bottom-0 left-0 h-[110%] w-full origin-bottom object-contain object-bottom transition-transform duration-300 group-hover:scale-105"
            />

            {/* Linear Gradient Overlay: transparent 0%-50% -> rgba(39, 49, 143, 0.7) 100% */}
            <div className="game-tile-overlay pointer-events-none absolute inset-0 rounded-[10px]" />

            {/* Optional NEW badge */}
            {category.isNew && (
              <span className="absolute left-2 top-2 z-10 rounded-[4px] bg-brand-yellow px-1.5 py-0.5 text-[10px] font-bold uppercase text-text-primary">
                NEW
              </span>
            )}

            {/* Bottom-left Title & Count */}
            <div className="relative z-10 flex h-full flex-col justify-end p-3">
              <div className="flex items-center gap-0.5 text-[14px] font-bold leading-tight text-white sm:text-[15px]">
                <span>{category.title}</span>
                <ChevronRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </div>
              <p className="mt-0.5 text-[11px] text-white/80 sm:text-xs">
                {category.countLabel}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile Pagination Dots */}
      {columnsCount > 1 && (
        <div className="mt-3 flex items-center justify-center gap-1.5 md:hidden">
          {Array.from({ length: columnsCount }).map((_, idx) => {
            const isActive = idx === activeDot
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Games page ${idx + 1}`}
                onClick={() => scrollToColumn(idx)}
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
