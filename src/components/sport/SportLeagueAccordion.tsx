import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useBetslipStore } from '@/store/betslipStore'
import type { OddMarketOutcome } from '@/types/casino'
import type { SportLeagueGroup } from '@/types/sport'

interface SportLeagueAccordionProps {
  league: SportLeagueGroup
}

const OUTCOMES: OddMarketOutcome[] = ['1', 'X', '2']

export function SportLeagueAccordion({ league }: SportLeagueAccordionProps) {
  const [isOpen, setIsOpen] = useState(true)
  const picks = useBetslipStore((state) => state.picks)
  const togglePick = useBetslipStore((state) => state.togglePick)

  return (
    <div className="overflow-hidden rounded-[10px] border border-border-subtle bg-white shadow-2xs">
      {/* Navy League Header */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-[44px] w-full cursor-pointer items-center justify-between bg-navy-800 px-4 text-left"
      >
        <div className="flex items-baseline gap-2">
          <h3 className="text-[14px] font-semibold text-white">
            {league.name}
          </h3>
          <span className="text-xs text-brand-indigo">{league.country}</span>
        </div>
        <ChevronDown
          className={[
            'h-4 w-4 text-white/80 transition-transform',
            isOpen ? 'rotate-0' : '-rotate-90',
          ].join(' ')}
        />
      </button>

      {isOpen && (
        <div>
          {/* 1 X 2 Header Row */}
          <div className="hidden items-center justify-end border-b border-border-divider px-4 py-2 text-[11px] font-semibold text-text-muted sm:flex">
            <div className="flex items-center gap-1.5 pr-[46px]">
              <span className="w-[68px] text-center">1</span>
              <span className="w-[68px] text-center">X</span>
              <span className="w-[68px] text-center">2</span>
            </div>
          </div>

          {/* Match Rows */}
          <div className="divide-y divide-border-divider">
            {league.matches.map((match) => {
              const matchLabel = `${match.homeTeam} vs ${match.awayTeam}`
              const selectedPick = picks.find((p) => p.matchId === match.id)

              return (
                <div
                  key={match.id}
                  className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  {/* Teams & Live/Time */}
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-text-primary">
                      {matchLabel}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      {match.isLive && (
                        <span className="inline-flex shrink-0 items-center rounded-[4px] bg-status-live px-[6px] py-[2px] text-[10px] font-bold uppercase leading-none tracking-wide text-white">
                          LIVE
                        </span>
                      )}
                      <span className="text-xs text-text-muted">
                        {match.scoreOrTime}
                      </span>
                    </div>
                  </div>

                  {/* Odds + More Markets */}
                  <div className="flex shrink-0 items-center gap-1.5">
                    {OUTCOMES.map((outcome) => {
                      const oddsValue = match.odds[outcome]
                      const isSelected = selectedPick?.outcome === outcome

                      return (
                        <button
                          key={outcome}
                          type="button"
                          onClick={() =>
                            togglePick({
                              matchId: match.id,
                              matchLabel,
                              outcome,
                              odds: oddsValue,
                            })
                          }
                          className={[
                            'flex h-[38px] w-[68px] cursor-pointer items-center justify-center rounded-[6px] border text-[13px] font-bold transition-colors',
                            isSelected
                              ? 'border-navy-800 bg-navy-800 text-brand-yellow'
                              : 'border-border-subtle bg-surface-subtle text-text-primary hover:border-border-strong hover:bg-surface-hover',
                          ].join(' ')}
                        >
                          {oddsValue.toFixed(2)}
                        </button>
                      )
                    })}

                    <span className="w-[40px] text-right text-xs font-semibold text-navy-800">
                      +{match.moreMarketsCount}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
