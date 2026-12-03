import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useBetslipStore } from '@/store/betslipStore'
import type { RecommendedBetCard } from '@/types/sport'

interface SportRecommendedBetsProps {
  bets: RecommendedBetCard[]
}

export function SportRecommendedBets({ bets }: SportRecommendedBetsProps) {
  const [isOpen, setIsOpen] = useState(true)
  const addMultiplePicks = useBetslipStore((state) => state.addMultiplePicks)
  const openDrawer = useBetslipStore((state) => state.openDrawer)

  const handleAddToBetslip = (bet: RecommendedBetCard) => {
    addMultiplePicks(
      bet.legs.map((leg) => ({
        matchId: leg.matchId,
        matchLabel: `${leg.matchLabel} (${leg.pickLabel})`,
        outcome: leg.outcome,
        odds: leg.odds,
      }))
    )
    openDrawer()
  }

  return (
    <section
      id="recommended"
      className="overflow-hidden rounded-[10px] border border-[#E2E8F0] bg-white shadow-2xs"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-[44px] w-full cursor-pointer items-center justify-between bg-[#223276] px-4 text-left"
      >
        <h2 className="text-[14px] font-semibold text-white">
          Recommended bets
        </h2>
        <ChevronDown
          className={[
            'h-4 w-4 text-white/80 transition-transform',
            isOpen ? 'rotate-0' : '-rotate-90',
          ].join(' ')}
        />
      </button>

      {isOpen && (
        <div className="grid grid-cols-1 gap-3 p-3.5 md:grid-cols-3">
          {bets.map((bet) => (
            <div
              key={bet.id}
              className="flex flex-col justify-between rounded-[8px] border border-[#E2E8F0] bg-[#FAFBFD] p-3.5"
            >
              <div>
                {/* Header: Odds + Win boost */}
                <div className="flex items-center justify-between">
                  <div className="text-xs text-[#475569]">
                    Odds{' '}
                    <strong className="text-[15px] font-extrabold text-[#0F172A]">
                      {bet.totalOdds.toFixed(2)}
                    </strong>
                  </div>
                  <span className="rounded-[4px] bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-semibold text-[#15803D]">
                    {bet.boostLabel}
                  </span>
                </div>

                {/* Legs */}
                <div className="mt-3 space-y-2.5">
                  {bet.legs.map((leg) => (
                    <div
                      key={leg.matchId}
                      className="flex items-start justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#0F172A]">
                          {leg.pickLabel}
                        </p>
                        <p className="truncate text-[11px] text-[#64748B]">
                          {leg.matchLabel}
                        </p>
                      </div>
                      <span className="shrink-0 font-bold text-[#0F172A]">
                        {leg.odds.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer: Code + Add button */}
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3">
                <span className="text-[11px] font-medium text-[#64748B]">
                  Code: <strong className="text-[#0F172A]">{bet.code}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleAddToBetslip(bet)}
                  className="h-8 cursor-pointer rounded-[6px] bg-[#F6C827] px-3 text-xs font-semibold text-[#0F172A] transition hover:bg-[#EAB915]"
                >
                  Add to betslip
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
