import { ChevronRight, Search } from 'lucide-react'
import { useRef, useState } from 'react'
import { HeroCarousel } from '@/components/home/HeroCarousel'
import { SvgIcon } from '@/components/ui/SvgIcon'
import type { LobbyCategorySection, LobbyPageData } from '@/types/lobby'

interface GameLobbyViewProps {
  data: LobbyPageData
}

function LobbyCategoryRow({
  section,
  games,
}: {
  section: LobbyCategorySection
  games: LobbyCategorySection['games']
}) {
  const mobileScrollRef = useRef<HTMLDivElement>(null)
  const [activeDot, setActiveDot] = useState(0)
  const totalMobileSlides = games.length + 1 // header card + game cards

  const handleMobileScroll = () => {
    const el = mobileScrollRef.current
    if (!el || el.children.length === 0) return
    const firstChild = el.children[0] as HTMLElement
    const step = firstChild.offsetWidth + 12
    if (step <= 0) return
    const index = Math.min(
      totalMobileSlides - 1,
      Math.max(0, Math.round(el.scrollLeft / step))
    )
    setActiveDot(index)
  }

  const scrollToSlide = (idx: number) => {
    const el = mobileScrollRef.current
    if (!el) return
    const child = el.children[idx] as HTMLElement | undefined
    if (child) {
      el.scrollTo({ left: child.offsetLeft, behavior: 'smooth' })
      setActiveDot(idx)
    }
  }

  const headerCard = (isMobile: boolean) => (
    <div
      className={[
        'group relative block shrink-0 overflow-visible rounded-[10px] bg-[#0742A8] shadow-xs',
        isMobile
          ? 'h-[108px] w-[46%] snap-start sm:h-[120px] sm:w-[34%]'
          : 'h-[137px] w-[220px]',
      ].join(' ')}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[10px]">
        <div className="game-tile-glow absolute inset-0" />
      </div>

      <img
        src={section.imageUrl}
        alt={section.headerTitle}
        className="pointer-events-none absolute bottom-0 left-0 h-[110%] w-full origin-bottom object-contain object-bottom transition-transform duration-300 group-hover:scale-105"
      />

      <div className="game-tile-overlay pointer-events-none absolute inset-0 rounded-[10px]" />

      <div className="relative z-10 flex h-full flex-col justify-end p-3">
        <div className="flex items-center gap-0.5 text-[14px] font-bold leading-tight text-white md:text-[15px]">
          <span className="truncate">{section.headerTitle}</span>
          <ChevronRight className="h-4 w-4 shrink-0" />
        </div>
        <p className="mt-0.5 text-[11px] text-white/80 md:text-xs">
          {section.countLabel}
        </p>
      </div>
    </div>
  )

  const gameCard = (game: LobbyCategorySection['games'][number], isMobile: boolean) => (
    <button
      key={game.id}
      type="button"
      className={[
        `group relative flex shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[10px] bg-gradient-to-br ${game.gradient} p-3 text-left shadow-xs transition-transform duration-200 hover:-translate-y-0.5`,
        isMobile
          ? 'h-[108px] w-[46%] snap-start sm:h-[120px] sm:w-[34%]'
          : 'h-[137px] w-[196px]',
      ].join(' ')}
    >
      <div className="flex items-start justify-between">
        {game.isNew ? (
          <span className="rounded-[4px] bg-[#EF3B4A] px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
            NEW
          </span>
        ) : (
          <span />
        )}
        <span className="rounded-[4px] bg-black/30 px-1.5 py-0.5 text-[10px] font-medium text-white/80">
          {game.provider}
        </span>
      </div>

      <div>
        <p className="text-[14px] font-extrabold leading-tight text-white drop-shadow-xs md:text-[15px]">
          {game.title}
        </p>
      </div>
    </button>
  )

  return (
    <section id={`lobby-sec-${section.id}`} className="scroll-mt-36">
      {/* Section Header */}
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-[#0F172A]">
          {section.title}
        </h2>
        <button
          type="button"
          className="flex cursor-pointer items-center gap-0.5 text-xs font-semibold text-[#475569] hover:text-[#0F172A]"
        >
          <span>View all</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Mobile: Header Card + Games in unified snap-scroll carousel with dots */}
      <div className="md:hidden">
        <div
          ref={mobileScrollRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar flex snap-x snap-mandatory items-center gap-3 overflow-x-auto scroll-smooth pt-2.5 pb-1"
        >
          {headerCard(true)}
          {games.map((g) => gameCard(g, true))}
        </div>

        {totalMobileSlides > 1 && (
          <div className="mt-2 flex items-center justify-center gap-1.5">
            {Array.from({ length: totalMobileSlides }).map((_, idx) => {
              const isActive = idx === activeDot
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`${section.title} slide ${idx + 1}`}
                  onClick={() => scrollToSlide(idx)}
                  className={[
                    'h-1.5 cursor-pointer rounded-full transition-all',
                    isActive
                      ? 'w-5 bg-[#F6C827]'
                      : 'w-1.5 bg-[#CBD5E1] hover:bg-[#94A3B8]',
                  ].join(' ')}
                />
              )
            })}
          </div>
        )}
      </div>

      {/* Desktop: Fixed Left Header Card + Divider + Scrollable Games */}
      <div className="hidden items-center gap-3 pt-2.5 md:flex">
        {headerCard(false)}
        <div className="h-[118px] w-px shrink-0 bg-[#CBD5E1]" />
        <div className="no-scrollbar flex flex-1 items-center gap-3 overflow-x-auto py-1">
          {games.map((g) => gameCard(g, false))}
        </div>
      </div>
    </section>
  )
}

export function GameLobbyView({ data }: GameLobbyViewProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    data.sections[0]?.id ?? ''
  )
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showMoreSeo, setShowMoreSeo] = useState(false)

  const handleCategoryClick = (id: string) => {
    setActiveCategoryId(id)
    document.getElementById(`lobby-sec-${id}`)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  const q = searchQuery.trim().toLowerCase()

  return (
    <div className="mx-auto max-w-[1200px] space-y-4 px-4 pt-0 pb-10 sm:space-y-5 sm:pt-5">
      {/* Top Hero Slider (same as Home) */}
      <HeroCarousel offers={data.heroOffers} />

      {/* Category Filter Bar */}
      <div className="overflow-hidden rounded-[10px] bg-[#223276] p-1.5 shadow-2xs md:p-0">
        <div className="no-scrollbar flex w-full items-stretch overflow-x-auto">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="flex h-[52px] min-w-[66px] flex-1 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-[8px] px-2 text-[11px] font-medium text-[#CBD5E1] transition hover:bg-white/10 hover:text-white md:h-[60px] md:min-w-[74px] md:rounded-none md:border-b-[3px] md:border-transparent"
          >
            <Search className="h-5 w-5" />
            <span>Search</span>
          </button>

          {data.sections.map((sec) => {
            const isActive = activeCategoryId === sec.id
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleCategoryClick(sec.id)}
                className={[
                  'flex h-[52px] min-w-[70px] flex-1 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-[8px] px-2 text-[11px] font-medium transition md:h-[60px] md:min-w-[76px] md:rounded-none md:border-b-[3px]',
                  isActive
                    ? 'bg-[#F6C827] text-[#0F172A] md:border-[#FFC93C] md:bg-[#314494] md:text-white'
                    : 'text-[#CBD5E1] hover:bg-white/10 hover:text-white md:border-transparent',
                ].join(' ')}
              >
                <span
                  className={
                    isActive
                      ? 'text-[#0F172A] md:text-[#FFC93C]'
                      : 'text-[#CBD5E1]'
                  }
                >
                  <SvgIcon name={sec.icon} className="h-5 w-5 md:h-6 md:w-6" />
                </span>
                <span className="truncate">{sec.title}</span>
              </button>
            )
          })}
        </div>

        {searchOpen && (
          <div className="border-t border-white/10 p-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search games..."
              className="h-9 w-full rounded-[6px] bg-white px-3 text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Recent Winners Strip */}
      <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-1.5 shadow-2xs md:border-0 md:bg-transparent md:p-0 md:shadow-none">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto md:gap-2.5 md:py-0.5">
          {data.winners.map((winner) => (
            <div
              key={winner.id}
              className="flex shrink-0 items-center gap-2.5 rounded-[8px] border border-[#EEF2F6] bg-[#F8FAFC] px-2.5 py-2 md:h-10 md:border-[#E2E8F0] md:bg-white md:px-3 md:py-0 md:shadow-2xs"
            >
              <span
                className={`h-9 w-9 shrink-0 rounded-[6px] md:h-6 md:w-6 md:rounded-[4px] ${winner.accentColor}`}
              />
              <div className="flex flex-col md:flex-row md:items-center md:gap-1">
                <strong className="text-[13px] font-bold leading-tight text-[#16A34A] md:order-2 md:text-xs">
                  {winner.amount}
                </strong>
                <span className="text-[11px] leading-tight text-[#475569] md:order-1 md:text-xs">
                  {winner.userMask} just won
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Rubric Rows */}
      <div className="space-y-5 md:space-y-6">
        {data.sections.map((section) => {
          const games = q
            ? section.games.filter((g) => g.title.toLowerCase().includes(q))
            : section.games

          if (q && games.length === 0) return null

          return (
            <LobbyCategoryRow
              key={section.id}
              section={section}
              games={games}
            />
          )
        })}
      </div>

      {/* Bottom SEO / Info Block */}
      <section className="rounded-[10px] border border-[#E2E8F0] bg-white p-5 shadow-2xs">
        <h2 className="text-[15px] font-bold text-[#0F172A]">
          {data.seoTitle}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#475569]">
          {data.seoSummary}
        </p>
        {showMoreSeo && (
          <p className="mt-2 text-xs leading-relaxed text-[#475569]">
            {data.seoMoreText}
          </p>
        )}
        <div className="mt-3 text-center">
          <button
            type="button"
            onClick={() => setShowMoreSeo((prev) => !prev)}
            className="h-8 cursor-pointer rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-xs font-semibold text-[#334155] transition hover:bg-[#F1F5F9]"
          >
            {showMoreSeo ? 'Show less' : 'Show more'}
          </button>
        </div>
      </section>
    </div>
  )
}
