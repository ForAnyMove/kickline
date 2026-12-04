import { useQuery } from '@tanstack/react-query'
import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { SportCategoriesBar } from '@/components/sport/SportCategoriesBar'
import { SportLeagueAccordion } from '@/components/sport/SportLeagueAccordion'
import { SportPromoCarousel } from '@/components/sport/SportPromoCarousel'
import { SportRecommendedBets } from '@/components/sport/SportRecommendedBets'
import { SvgIcon } from '@/components/ui/SvgIcon'
import { sportService } from '@/services/sportService'

type MatchFilterTab = 'live' | 'highlights' | 'upcoming' | 'outrights'
type MarketType = '1X2' | 'Total Goals' | 'Double Chance'

export function SportPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['sport-data'],
    queryFn: () => sportService.getSportData(),
  })

  const [selectedSport, setSelectedSport] = useState('soccer')
  const [selectedLeagueId, setSelectedLeagueId] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<MatchFilterTab>('highlights')
  const [activeMarket, setActiveMarket] = useState<MarketType>('1X2')
  const [sortLiveFirst, setSortLiveFirst] = useState(true)

  const filteredLeagues = useMemo(() => {
    if (!data) return []
    const q = searchQuery.trim().toLowerCase()

    return data.leagues
      .filter(
        (league) =>
          selectedLeagueId === 'all' || league.id === selectedLeagueId
      )
      .map((league) => {
        let matches = league.matches.filter((m) => {
          if (q) {
            const text =
              `${m.homeTeam} ${m.awayTeam} ${league.name}`.toLowerCase()
            if (!text.includes(q)) return false
          }
          if (activeTab === 'live') return m.isLive
          if (activeTab === 'upcoming') return !m.isLive
          return true
        })

        if (sortLiveFirst) {
          matches = [...matches].sort(
            (a, b) => Number(b.isLive) - Number(a.isLive)
          )
        }

        return { ...league, matches }
      })
      .filter((league) => league.matches.length > 0)
  }, [data, searchQuery, selectedLeagueId, activeTab, sortLiveFirst])

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1200px] space-y-4 px-4 py-6">
        <div className="h-[176px] animate-pulse rounded-[10px] bg-border-subtle" />
        <div className="h-[110px] animate-pulse rounded-[10px] bg-border-subtle" />
        <div className="h-[260px] animate-pulse rounded-[10px] bg-border-subtle" />
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-12 text-center">
        <p className="text-sm font-medium text-status-danger">
          Failed to load sport data.
        </p>
      </div>
    )
  }

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="w-full">
      {/* Top Promo Slider on Navy Backdrop */}
      <div className="w-full bg-navy-950 pt-5 pb-9">
        <div className="mx-auto max-w-[1200px] px-4">
          <SportPromoCarousel cards={data.promoCards} />
        </div>
      </div>

      {/* Main Sport Content with 20px Rounded Top Corners */}
      <div className="relative z-10 -mt-5 rounded-t-[20px] bg-surface-page pt-5 pb-10">
        <div className="mx-auto max-w-[1200px] space-y-5 px-4">
          {/* QuickLinks */}
      <section className="overflow-hidden rounded-[10px] border border-border-subtle bg-white shadow-2xs">
        <div className="flex h-[42px] items-center bg-navy-800 px-4">
          <h2 className="text-[14px] font-semibold text-white">QuickLinks</h2>
        </div>
        <div className="grid grid-cols-2 gap-2.5 p-3.5 sm:grid-cols-4">
          {data.quickLinks.map((ql) => (
            <button
              key={ql.id}
              type="button"
              onClick={() => scrollToSection(ql.targetId)}
              className="flex h-12.5 cursor-pointer items-center gap-2.5 rounded-[8px] border border-border-subtle bg-surface-soft px-3.5 text-left text-xs font-semibold text-text-primary transition hover:border-navy-800 hover:bg-surface-page"
            >
              <SvgIcon name={ql.icon} className="h-6 w-6 text-navy-800" />
              <span className="truncate">{ql.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Recommended Bets */}
      <SportRecommendedBets bets={data.recommendedBets} />

      {/* Sport Categories Icons Bar */}
      <SportCategoriesBar
        categories={data.sportCategories}
        selectedId={selectedSport}
        onSelect={setSelectedSport}
      />

      {/* Top Leagues */}
      <section
        id="top-leagues"
        className="overflow-hidden rounded-[10px] border border-border-subtle bg-white shadow-2xs"
      >
        <div className="flex h-[42px] items-center bg-navy-800 px-4">
          <h2 className="text-[14px] font-semibold text-white">Top leagues</h2>
        </div>
        <div className="flex flex-wrap gap-2.5 p-3.5">
          {data.topLeagues.map((league) => {
            const isSelected = selectedLeagueId === league.id
            return (
              <button
                key={league.id}
                type="button"
                onClick={() =>
                  setSelectedLeagueId((prev) =>
                    prev === league.id ? 'all' : league.id
                  )
                }
                className={[
                  'cursor-pointer rounded-[8px] border px-3.5 py-2 text-left transition',
                  isSelected
                    ? 'border-navy-800 bg-surface-active-tint'
                    : 'border-border-subtle bg-surface-soft hover:border-border-strong',
                ].join(' ')}
              >
                <p className="text-xs font-bold text-text-primary">
                  {league.name}
                </p>
                <p className="text-[11px] text-text-muted">{league.country}</p>
              </button>
            )
          })}
        </div>
      </section>

      {/* Search + Tabs + Market Pills */}
      <section id="search" className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-subtle" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search teams or leagues"
            className="h-10 w-full rounded-[8px] border border-border-subtle bg-white pl-10 pr-4 text-sm text-text-primary placeholder:text-text-subtle focus:border-navy-800 focus:outline-none"
          />
        </div>

        {/* Live / Highlights / Upcoming / Outrights */}
        <div className="grid grid-cols-4 rounded-[8px] bg-border-subtle/70 p-1">
          {(
            [
              { id: 'live', label: 'Live', hasDot: true },
              { id: 'highlights', label: 'Highlights' },
              { id: 'upcoming', label: 'Upcoming' },
              { id: 'outrights', label: 'Outrights' },
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={[
                  'flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] text-xs sm:text-sm font-semibold transition',
                  isActive
                    ? 'bg-white text-text-primary shadow-2xs'
                    : 'text-text-body hover:text-text-primary',
                ].join(' ')}
              >
                {'hasDot' in tab && tab.hasDot && (
                  <span className="h-2 w-2 rounded-full bg-status-success" />
                )}
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Market Type Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {(['1X2', 'Total Goals', 'Double Chance'] as const).map((market) => {
            const isActive = activeMarket === market
            return (
              <button
                key={market}
                type="button"
                onClick={() => setActiveMarket(market)}
                className={[
                  'h-9 cursor-pointer rounded-[8px] px-4 text-xs font-semibold transition',
                  isActive
                    ? 'bg-navy-800 text-white'
                    : 'border border-border-subtle bg-white text-text-secondary hover:bg-surface-muted',
                ].join(' ')}
              >
                {market}
              </button>
            )
          })}
        </div>

        {/* Filter & Sort Row */}
        <div className="flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => setSelectedLeagueId('all')}
            className="cursor-pointer rounded-[6px] border border-border-subtle bg-white px-3 py-1.5 font-semibold text-text-primary hover:bg-surface-muted"
          >
            Leagues:{' '}
            {selectedLeagueId === 'all'
              ? 'All'
              : data.topLeagues.find((l) => l.id === selectedLeagueId)?.name}
          </button>

          <button
            type="button"
            onClick={() => setSortLiveFirst((prev) => !prev)}
            className="cursor-pointer rounded-[6px] border border-border-subtle bg-white px-3 py-1.5 font-semibold text-text-primary hover:bg-surface-muted"
          >
            Sort: {sortLiveFirst ? 'Live first' : 'Default'}
          </button>
        </div>
      </section>

      {/* Matches List by League */}
      <section id="matches" className="space-y-4">
        {filteredLeagues.length === 0 ? (
          <div className="rounded-[10px] border border-border-subtle bg-white p-8 text-center text-sm text-text-muted">
            No matches found for the current filters.
          </div>
        ) : (
          filteredLeagues.map((league) => (
            <SportLeagueAccordion key={league.id} league={league} />
          ))
        )}
      </section>

      {/* Recent Big Winners */}
      <section
        id="winners"
        className="overflow-hidden rounded-[10px] border border-border-subtle bg-white shadow-2xs"
      >
        <div className="flex h-[44px] items-center justify-between bg-navy-800 px-4">
          <h2 className="text-[14px] font-semibold text-white">
            Recent big winners
          </h2>
          <span className="text-xs text-brand-indigo">sample data</span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-border-divider md:grid-cols-2 md:divide-x">
          {data.recentWinners.map((winner) => (
            <div
              key={winner.id}
              className="flex items-center justify-between px-4 py-2.5 text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="font-bold text-status-success">
                  {winner.amount}
                </span>
                <span className="text-text-muted">{winner.userMask}</span>
              </div>
              <span className="rounded-[4px] bg-surface-page px-2 py-0.5 text-[11px] font-medium text-text-secondary">
                {winner.betType}
              </span>
            </div>
          ))}
        </div>
      </section>
        </div>
      </div>
    </div>
  )
}
