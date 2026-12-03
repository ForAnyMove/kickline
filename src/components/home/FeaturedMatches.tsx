import { useBetslipStore } from '@/store/betslipStore'
import type { MatchEvent } from '@/types/casino'

interface FeaturedMatchesProps {
  matches: MatchEvent[]
}

export function FeaturedMatches({ matches }: FeaturedMatchesProps) {
  const picks = useBetslipStore((state) => state.picks)
  const togglePick = useBetslipStore((state) => state.togglePick)

  return (
    <div className="overflow-hidden rounded-[10px] border border-[#E2E8F0] bg-white shadow-2xs">
      {/* Navy Card Header */}
      <div className="flex h-[49px] items-center justify-between bg-[#223276] px-4">
        <h2 className="text-[15px] font-semibold text-white">
          Featured matches
        </h2>
        <span className="text-xs text-[#A5B4FC]">1X2, full time</span>
      </div>

      {/* Match Rows */}
      <div className="divide-y divide-[#EEF2F6]">
        {matches.map((match) => {
          const matchLabel = `${match.homeTeam} vs ${match.awayTeam}`
          const selectedPick = picks.find((p) => p.matchId === match.id)

          return (
            <div
              key={match.id}
              className="flex min-h-[68px] flex-row items-center justify-between gap-2 px-3 py-2.5 sm:h-[72px] sm:gap-3 sm:px-4 sm:py-0"
            >
              {/* Match Info */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  {match.isLive && (
                    <span className="inline-flex shrink-0 items-center rounded-[4px] bg-[#EF3B4A] px-[6px] py-[2px] text-[10px] font-bold uppercase leading-none tracking-wide text-white">
                      LIVE
                    </span>
                  )}
                  <p className="text-[13px] font-semibold leading-snug text-[#0F172A] sm:truncate sm:text-[14px]">
                    {matchLabel}
                  </p>
                </div>
                <p className="mt-0.5 text-[11px] text-[#64748B] sm:text-xs">
                  {match.isLive ? match.liveMinute : match.kickoffLabel}
                </p>
              </div>

              {/* 1X2 Odds Buttons */}
              <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                {match.outcomes.map((option) => {
                  const isSelected = selectedPick?.outcome === option.outcome
                  return (
                    <button
                      key={option.outcome}
                      type="button"
                      onClick={() =>
                        togglePick({
                          matchId: match.id,
                          matchLabel,
                          outcome: option.outcome,
                          odds: option.odds,
                        })
                      }
                      className={[
                        'flex h-[44px] w-[48px] cursor-pointer flex-col items-center justify-center rounded-[6px] border transition-colors sm:h-[47px] sm:w-[70px]',
                        isSelected
                          ? 'border-[#223276] bg-[#223276] text-white'
                          : 'border-[#E2E8F0] bg-[#F4F6FA] text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#E9EEF7]',
                      ].join(' ')}
                    >
                      <span className="text-[12px] font-bold leading-tight">
                        {option.outcome}
                      </span>
                      <span
                        className={[
                          'mt-0.5 text-[11px] font-medium leading-tight',
                          isSelected ? 'text-[#F6C827]' : 'text-[#64748B]',
                        ].join(' ')}
                      >
                        {option.odds.toFixed(2)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
