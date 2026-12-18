import { useQuery } from '@tanstack/react-query'
import { ArrowRight, Radio, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BetSlip } from '@/components/home/BetSlip'
import { MatchMarketsModal } from '@/components/sport/MatchMarketsModal'
import { SportLeagueAccordion } from '@/components/sport/SportLeagueAccordion'
import { SvgIcon } from '@/components/ui/SvgIcon'
import { sportService } from '@/services/sportService'
import type {
  SportLeagueGroup,
  SportMarketType,
  SportMatchRow,
} from '@/types/sport'

const SPORT_ONLY_EXCLUDED = new Set(['codes', 'swipe-bet', 'stream'])

export function LivePage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['sport-data'],
    queryFn: () => sportService.getSportData(),
    refetchInterval: (query) =>
      query.state.data?.syncMeta?.frontendPollMs || false,
  })

  const [selectedSport, setSelectedSport] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeMarket, setActiveMarket] = useState<SportMarketType>('1X2')
  const [openedMatch, setOpenedMatch] = useState<{
    match: SportMatchRow
    league: SportLeagueGroup
  } | null>(null)

  const liveLeaguesAll = useMemo(() => {
    if (!data) return []
    return data.leagues
      .map((league) => ({
        ...league,
        matches: league.matches.filter((m) => m.isLive),
      }))
      .filter((league) => league.matches.length > 0)
  }, [data])

  const totalLiveCount = useMemo(
    () => liveLeaguesAll.reduce((sum, l) => sum + l.matches.length, 0),
    [liveLeaguesAll]
  )

  const liveCountBySport = useMemo(() => {
    const map = new Map<string, number>()
    for (const league of liveLeaguesAll) {
      map.set(
        league.sportId,
        (map.get(league.sportId) ?? 0) + league.matches.length
      )
    }
    return map
  }, [liveLeaguesAll])

  const filteredLiveLeagues = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return liveLeaguesAll
      .filter(
        (league) =>
          q.length > 0 ||
          selectedSport === 'all' ||
          league.sportId === selectedSport
      )
      .map((league) => ({
        ...league,
        matches: league.matches.filter((m) => {
          if (!q) return true
          return `${m.homeTeam} ${m.awayTeam} ${league.name} ${league.country}`
            .toLowerCase()
            .includes(q)
        }),
      }))
      .filter((league) => league.matches.length > 0)
  }, [liveLeaguesAll, searchQuery, selectedSport])

  // Soonest upcoming matches shown as "Starting Soon" when no live matches are active
  const startingSoonLeagues = useMemo(() => {
    if (!data || totalLiveCount > 0) return []
    return data.leagues
      .map((league) => ({
        ...league,
        matches: league.matches.filter((m) => !m.isLive).slice(0, 2),
      }))
      .filter((league) => league.matches.length > 0)
      .slice(0, 3)
  }, [data, totalLiveCount])

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1200px] space-y-4 px-4 py-6">
        <div className="h-[112px] animate-pulse rounded-[12px] bg-border-subtle" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_340px]">
          <div className="h-[340px] animate-pulse rounded-[10px] bg-border-subtle" />
          <div className="h-[300px] animate-pulse rounded-[10px] bg-border-subtle" />
        </div>
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-12 text-center">
        <p className="text-sm font-medium text-status-danger">
          Failed to load live events.
        </p>
      </div>
    )
  }

  const sportTabs = data.sportCategories.filter(
    (c) => !SPORT_ONLY_EXCLUDED.has(c.id)
  )

  return (
    <div className="w-full">
      {/* Distinct Dark Live Betting Header */}
      <div className="w-full bg-navy-950 pt-5 pb-9 text-white">
        <div className="mx-auto max-w-[1200px] px-4">
          <div className="flex flex-col gap-4 rounded-[12px] border border-white/10 bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-full bg-status-live/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-status-live" />
                In-Play Live Center
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-[26px]">
                Live Betting
              </h1>
              <p className="text-xs text-white/75 sm:text-sm">
                Real-time in-play scores &amp; dynamic odds across all active
                sports.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2 rounded-[8px] border border-white/10 bg-navy-950/70 px-3.5 py-2 text-xs">
                <Radio className="h-4 w-4 text-status-success" />
                <div>
                  <p className="font-bold text-white">{totalLiveCount} Live</p>
                  <p className="text-[10px] text-white/60">
                    {liveCountBySport.size}{' '}
                    {liveCountBySport.size === 1 ? 'sport' : 'sports'} active
                  </p>
                </div>
              </div>

              <Link
                to="/sport"
                className="inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-brand-yellow px-4 text-xs font-bold text-text-primary transition hover:bg-brand-yellow-hover"
              >
                <span>Pre-match Sports</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Live Workspace with Inline Sticky BetSlip */}
      <div className="relative z-10 -mt-5 rounded-t-[20px] bg-surface-page pt-5 pb-10">
        <div className="mx-auto max-w-[1200px] space-y-4 px-4">
          {/* Live Sport Filter Strip */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedSport('all')}
              className={[
                'inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-xs font-bold transition',
                selectedSport === 'all'
                  ? 'border-navy-800 bg-navy-800 text-brand-yellow'
                  : 'border-border-subtle bg-white text-text-primary hover:border-border-strong',
              ].join(' ')}
            >
              <span>All Live</span>
              <span
                className={[
                  'rounded-full px-1.5 py-0.5 text-[10px] font-bold',
                  selectedSport === 'all'
                    ? 'bg-brand-yellow text-navy-950'
                    : 'bg-surface-soft text-text-muted',
                ].join(' ')}
              >
                {totalLiveCount}
              </span>
            </button>

            {sportTabs.map((cat) => {
              const count = liveCountBySport.get(cat.id) ?? 0
              const isSelected = selectedSport === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setSelectedSport((prev) =>
                      prev === cat.id ? 'all' : cat.id
                    )
                  }
                  className={[
                    'inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition',
                    isSelected
                      ? 'border-navy-800 bg-navy-800 text-white'
                      : 'border-border-subtle bg-white text-text-primary hover:border-border-strong',
                    count === 0 && !isSelected ? 'opacity-65' : '',
                  ].join(' ')}
                >
                  <SvgIcon
                    name={cat.icon}
                    className={
                      isSelected
                        ? 'h-4 w-4 text-brand-yellow'
                        : 'h-4 w-4 text-navy-800'
                    }
                  />
                  <span>{cat.label}</span>
                  {count > 0 && (
                    <span className="rounded-full bg-status-live px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                      {count}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* 2-Column Live Board + Sticky BetSlip */}
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_340px]">
            <div className="space-y-4">
              {/* Search + Market Pills Toolbar */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-subtle" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search live matches or leagues..."
                    className="h-9 w-full rounded-[8px] border border-border-subtle bg-white pl-9 pr-3 text-xs text-text-primary placeholder:text-text-subtle focus:border-navy-800 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-1.5">
                  {(['1X2', 'Total Goals', 'Double Chance'] as const).map(
                    (market) => {
                      const isActive = activeMarket === market
                      return (
                        <button
                          key={market}
                          type="button"
                          onClick={() => setActiveMarket(market)}
                          className={[
                            'h-9 cursor-pointer rounded-[8px] px-3 text-xs font-semibold transition',
                            isActive
                              ? 'bg-navy-800 text-white'
                              : 'border border-border-subtle bg-white text-text-secondary hover:bg-surface-muted',
                          ].join(' ')}
                        >
                          {market}
                        </button>
                      )
                    }
                  )}
                </div>
              </div>

              {/* Live Matches or Smart "Starting Soon" Fallback */}
              {filteredLiveLeagues.length > 0 ? (
                <div className="space-y-4">
                  {filteredLiveLeagues.map((league) => (
                    <SportLeagueAccordion
                      key={league.id}
                      league={league}
                      activeMarket={activeMarket}
                      onOpenMatch={(match, lg) =>
                        setOpenedMatch({ match, league: lg })
                      }
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-[10px] border border-border-subtle bg-white p-6 text-center shadow-2xs">
                    <div className="mx-auto mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-surface-soft text-navy-800">
                      <Radio className="h-5 w-5" />
                    </div>
                    <h2 className="text-base font-bold text-text-primary">
                      {totalLiveCount === 0
                        ? 'No live events in progress right now'
                        : 'No live matches for this filter'}
                    </h2>
                    <p className="mt-1 text-xs text-text-muted">
                      {totalLiveCount === 0
                        ? 'Check out the matches starting soon below, or browse the full pre-match schedule.'
                        : 'Try switching back to All Live or clearing your search.'}
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      {selectedSport !== 'all' || searchQuery ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSport('all')
                            setSearchQuery('')
                          }}
                          className="cursor-pointer rounded-[8px] bg-navy-800 px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-700"
                        >
                          Show all live events
                        </button>
                      ) : (
                        <Link
                          to="/sport"
                          className="inline-flex items-center gap-1.5 rounded-[8px] bg-navy-800 px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-700"
                        >
                          <span>Go to Pre-match Sports</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>

                  {startingSoonLeagues.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-text-primary">
                          Starting Soon
                        </h3>
                        <Link
                          to="/sport"
                          className="text-xs font-semibold text-navy-800 hover:underline"
                        >
                          View full schedule →
                        </Link>
                      </div>
                      {startingSoonLeagues.map((league) => (
                        <SportLeagueAccordion
                          key={league.id}
                          league={league}
                          activeMarket={activeMarket}
                          onOpenMatch={(match, lg) =>
                            setOpenedMatch({ match, league: lg })
                          }
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Sticky BetSlip on Desktop */}
            <div className="hidden lg:sticky lg:top-[175px] lg:block">
              <BetSlip />
            </div>
          </div>
        </div>
      </div>

      <MatchMarketsModal
        match={openedMatch?.match ?? null}
        leagueName={openedMatch?.league.name}
        leagueCountry={openedMatch?.league.country}
        onClose={() => setOpenedMatch(null)}
      />
    </div>
  )
}
