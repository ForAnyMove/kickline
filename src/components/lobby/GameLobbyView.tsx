import { ArrowLeft, ChevronRight, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { HeroCarousel } from '@/components/home/HeroCarousel'
import { SvgIcon } from '@/components/ui/SvgIcon'
import { useAuthStore } from '@/store/authStore'
import type { LobbyCategorySection, LobbyPageData } from '@/types/lobby'

const ROW_MAX_GAMES = 15
const GRID_ROWS_STEP = 4

function getGridColumnsForWidth(width: number): number {
  if (width >= 1024) return 5
  if (width >= 768) return 4
  if (width >= 640) return 3
  return 2
}

interface GameLobbyViewProps {
  data: LobbyPageData
  basePath: '/casino' | '/virtuals'
  backLabel: string
  forcedCategoryId?: string
  resolveCategoryPath?: (sectionId: string) => string
}

function LobbyCategoryRow({
  section,
  games,
  categoryPath,
}: {
  section: LobbyCategorySection
  games: LobbyCategorySection['games']
  categoryPath: string
}) {
  const mobileScrollRef = useRef<HTMLDivElement>(null)
  const [activeDot, setActiveDot] = useState(0)
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const openAuthModal = useAuthStore((state) => state.openAuthModal)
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
    <Link
      to={categoryPath}
      className={[
        'group relative block shrink-0 overflow-visible rounded-[10px] bg-tile-blue shadow-xs',
        isMobile
          ? 'h-[108px] w-[46%] snap-start sm:h-[120px] sm:w-[34%]'
          : 'h-[126px] w-[190px] lg:h-[137px] lg:w-[220px]',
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
    </Link>
  )

  const gameCard = (game: LobbyCategorySection['games'][number], isMobile: boolean) => (
    <button
      key={game.id}
      type="button"
      onClick={() => {
        if (!user) {
          openAuthModal('login')
          return
        }
        navigate(`/games/${encodeURIComponent(game.id)}`, { state: { game } })
      }}
      className={[
        `group relative flex shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[10px] bg-gradient-to-br ${game.gradient} p-3 text-left shadow-xs transition-transform duration-200 hover:-translate-y-0.5`,
        isMobile
          ? 'h-[108px] w-[46%] snap-start sm:h-[120px] sm:w-[34%]'
          : 'h-[126px] w-[176px] lg:h-[137px] lg:w-[196px]',
      ].join(' ')}
    >
      {game.imageUrl && (
        <img
          src={game.imageUrl}
          alt={game.title}
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      )}

      <div className="relative z-10 flex items-start justify-between">
        {game.isNew ? (
          <span className="rounded-[4px] bg-status-live px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
            NEW
          </span>
        ) : (
          <span />
        )}
      </div>
    </button>
  )

  return (
    <section id={`lobby-sec-${section.id}`} className="scroll-mt-36">
      {/* Section Header */}
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-text-primary">
          {section.title}
        </h2>
        <Link
          to={categoryPath}
          className="flex items-center gap-0.5 text-xs font-semibold text-text-body hover:text-text-primary"
        >
          <span>View all</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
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
                      ? 'w-5 bg-brand-yellow'
                      : 'w-1.5 bg-border-strong hover:bg-text-subtle',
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
        <div className="h-[118px] w-px shrink-0 bg-border-strong" />
        <div className="no-scrollbar flex flex-1 items-center gap-3 overflow-x-auto py-1">
          {games.map((g) => gameCard(g, false))}
        </div>
      </div>
    </section>
  )
}

export function GameLobbyView({
  data,
  basePath,
  backLabel,
  forcedCategoryId,
  resolveCategoryPath,
}: GameLobbyViewProps) {
  const { categoryId: paramCategoryId } = useParams<{ categoryId?: string }>()
  const categoryId = forcedCategoryId ?? paramCategoryId
  const getCategoryPath = (id: string) =>
    resolveCategoryPath ? resolveCategoryPath(id) : `${basePath}/${id}`
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const openAuthModal = useAuthStore((state) => state.openAuthModal)
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    data.sections[0]?.id ?? ''
  )
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showMoreSeo, setShowMoreSeo] = useState(false)
  const [visibleRows, setVisibleRows] = useState(GRID_ROWS_STEP)
  const [gridCols, setGridCols] = useState(() =>
    typeof window !== 'undefined' ? getGridColumnsForWidth(window.innerWidth) : 5
  )

  useEffect(() => {
    setVisibleRows(GRID_ROWS_STEP)
  }, [categoryId])

  useEffect(() => {
    const handleResize = () => {
      setGridCols(getGridColumnsForWidth(window.innerWidth))
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const selectedSection = categoryId
    ? data.sections.find((s) => s.id === categoryId)
    : undefined

  const handleCategoryClick = (id: string) => {
    setActiveCategoryId(id)
    document.getElementById(`lobby-sec-${id}`)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  const winnerGameThumbs = useMemo(() => {
    const seen = new Set<string>()
    const pool: { title: string; imageUrl: string }[] = []
    for (const sec of data.sections) {
      for (const g of sec.games) {
        if (g.imageUrl && !seen.has(g.id)) {
          seen.add(g.id)
          pool.push({ title: g.title, imageUrl: g.imageUrl })
        }
      }
    }
    return pool
  }, [data.sections])

  const q = searchQuery.trim().toLowerCase()

  return (
    <div className="mx-auto max-w-[1200px] space-y-4 px-4 pt-0 pb-10 sm:space-y-5 sm:pt-5">
      {/* Top Hero Slider (same as Home) */}
      <HeroCarousel offers={data.heroOffers} />

      {/* Category Filter Bar (hidden when a specific category is opened) */}
      {!categoryId && (
        <div className="overflow-hidden rounded-[10px] bg-navy-800 p-1.5 shadow-2xs md:p-0">
          <div className="no-scrollbar flex w-full items-stretch overflow-x-auto">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="flex h-[52px] min-w-[66px] flex-1 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-[8px] px-2 text-[11px] font-medium text-border-strong transition hover:bg-white/10 hover:text-white md:h-[60px] md:min-w-[74px] md:rounded-none md:border-b-[3px] md:border-transparent"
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
                    <SvgIcon
                      name={sec.icon}
                      className="h-5 w-5 md:h-6 md:w-6"
                    />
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
                className="h-9 w-full rounded-[6px] bg-white px-3 text-xs text-text-primary placeholder:text-text-subtle focus:outline-none"
              />
            </div>
          )}
        </div>
      )}

      {/* Recent Winners Strip (Continuous Right-to-Left Marquee with Game Thumbnails) */}
      {data.winners.length > 0 && (
        <div className="overflow-hidden rounded-[10px] border border-border-subtle bg-white p-1.5 shadow-2xs md:border-0 md:bg-transparent md:p-0 md:shadow-none">
          <div className="animate-winners-marquee flex w-max items-center md:py-0.5">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1}
                className="flex shrink-0 items-center gap-2 pr-2 md:gap-2.5 md:pr-2.5"
              >
                {data.winners.map((winner, idx) => {
                  const thumb =
                    winnerGameThumbs.length > 0
                      ? winnerGameThumbs[idx % winnerGameThumbs.length]
                      : undefined
                  return (
                    <div
                      key={`${copyIdx}-${winner.id}`}
                      className="flex shrink-0 items-center gap-2.5 rounded-[8px] border border-border-divider bg-surface-muted px-2.5 py-2 md:h-10 md:border-border-subtle md:bg-white md:px-3 md:py-0 md:shadow-2xs"
                    >
                      {thumb ? (
                        <img
                          src={thumb.imageUrl}
                          alt={thumb.title}
                          loading="lazy"
                          className={`h-9 w-9 shrink-0 rounded-[6px] object-cover md:h-7 md:w-7 md:rounded-[4px] ${winner.accentColor}`}
                        />
                      ) : (
                        <span
                          className={`h-9 w-9 shrink-0 rounded-[6px] md:h-7 md:w-7 md:rounded-[4px] ${winner.accentColor}`}
                        />
                      )}
                      <div className="flex flex-col md:flex-row md:items-center md:gap-1">
                        <strong className="text-[13px] font-bold leading-tight text-status-success md:order-2 md:text-xs">
                          {winner.amount}
                        </strong>
                        <span className="text-[11px] leading-tight text-text-body md:order-1 md:text-xs">
                          {winner.userMask} just won
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Single Category Grid View OR All Category Rubric Rows */}
      {categoryId ? (
        selectedSection ? (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Link
                  to={basePath}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-border-subtle bg-white px-3 text-xs font-semibold text-text-primary shadow-2xs transition hover:bg-surface-muted"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{backLabel}</span>
                </Link>

                <div>
                  <h1 className="text-[20px] font-extrabold leading-tight text-text-primary">
                    {selectedSection.headerTitle}
                  </h1>
                  <p className="text-xs text-text-muted">
                    {selectedSection.countLabel}
                  </p>
                </div>
              </div>
            </div>

            {(() => {
              const maxVisible = visibleRows * gridCols
              const visibleGames = selectedSection.games.slice(0, maxVisible)
              const remaining = selectedSection.games.length - visibleGames.length

              return (
                <>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {visibleGames.map((game) => (
                      <button
                        key={game.id}
                        type="button"
                        onClick={() => {
                          if (!user) {
                            openAuthModal('login')
                            return
                          }
                          navigate(`/games/${encodeURIComponent(game.id)}`, {
                            state: { game },
                          })
                        }}
                        className={`group relative flex h-[126px] cursor-pointer flex-col justify-between overflow-hidden rounded-[10px] bg-gradient-to-br ${game.gradient} p-3 text-left shadow-xs transition-transform duration-200 hover:-translate-y-0.5 sm:h-[137px]`}
                      >
                        {game.imageUrl && (
                          <img
                            src={game.imageUrl}
                            alt={game.title}
                            loading="lazy"
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        )}

                        <div className="relative z-10 flex items-start justify-between">
                          {game.isNew ? (
                            <span className="rounded-[4px] bg-status-live px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                              NEW
                            </span>
                          ) : (
                            <span />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>

                  {remaining > 0 && (
                    <div className="flex flex-col items-center gap-1.5 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleRows((prev) => prev + GRID_ROWS_STEP)
                        }
                        className="h-10 cursor-pointer rounded-[8px] bg-navy-800 px-6 text-xs font-bold text-white shadow-2xs transition hover:bg-navy-700"
                      >
                        Load more
                      </button>
                      <span className="text-[11px] text-text-muted">
                        Showing {visibleGames.length} of{' '}
                        {selectedSection.games.length} games
                      </span>
                    </div>
                  )}
                </>
              )
            })()}
          </section>
        ) : (
          <div className="rounded-[10px] border border-border-subtle bg-white p-8 text-center shadow-2xs">
            <p className="text-sm font-medium text-text-body">
              Category not found.
            </p>
            <Link
              to={basePath}
              className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-navy-800 px-4 text-xs font-semibold text-white hover:bg-navy-950"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{backLabel}</span>
            </Link>
          </div>
        )
      ) : (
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
                games={games.slice(0, ROW_MAX_GAMES)}
                categoryPath={getCategoryPath(section.id)}
              />
            )
          })}
        </div>
      )}

      {/* Bottom SEO / Info Block */}
      <section className="rounded-[10px] border border-border-subtle bg-white p-5 shadow-2xs">
        <h2 className="text-[15px] font-bold text-text-primary">
          {data.seoTitle}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-text-body">
          {data.seoSummary}
        </p>
        {showMoreSeo && (
          <p className="mt-2 text-xs leading-relaxed text-text-body">
            {data.seoMoreText}
          </p>
        )}
        <div className="mt-3 text-center">
          <button
            type="button"
            onClick={() => setShowMoreSeo((prev) => !prev)}
            className="h-8 cursor-pointer rounded-[6px] border border-border-subtle bg-surface-muted px-4 text-xs font-semibold text-text-secondary transition hover:bg-surface-page"
          >
            {showMoreSeo ? 'Show less' : 'Show more'}
          </button>
        </div>
      </section>
    </div>
  )
}
