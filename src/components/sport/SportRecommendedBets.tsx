import { Check, ChevronDown, Copy } from 'lucide-react'
import { useState } from 'react'
import { useBetslipStore } from '@/store/betslipStore'
import type { RecommendedBetCard } from '@/types/sport'

interface SportRecommendedBetsProps {
  bets: RecommendedBetCard[]
}

export function SportRecommendedBets({ bets }: SportRecommendedBetsProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const addMultiplePicks = useBetslipStore((state) => state.addMultiplePicks)
  const openDrawer = useBetslipStore((state) => state.openDrawer)

  const handleCopyCode = (code: string) => {
    void navigator.clipboard?.writeText(code)
    setCopiedCode(code)
    setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev))
    }, 1800)
  }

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
      className="scroll-mt-[175px] overflow-hidden rounded-[10px] border border-border-subtle bg-white shadow-2xs"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-[44px] w-full cursor-pointer items-center justify-between bg-navy-800 px-4 text-left"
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
        <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {bets.map((bet) => (
            <div
              key={bet.id}
              className="flex flex-col justify-between rounded-[8px] border border-border-subtle bg-surface-soft p-3.5"
            >
              <div>
                {/* Header: Odds + Win boost */}
                <div className="flex items-center justify-between">
                  <div className="text-xs text-text-body">
                    Odds{' '}
                    <strong className="text-[15px] font-extrabold text-text-primary">
                      {bet.totalOdds.toFixed(2)}
                    </strong>
                  </div>
                  <span className="rounded-[4px] bg-status-success-bg px-2 py-0.5 text-[10px] font-semibold text-status-success-dark">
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
                        <p className="truncate font-semibold text-text-primary">
                          {leg.pickLabel}
                        </p>
                        <p className="truncate text-[11px] text-text-muted">
                          {leg.matchLabel}
                        </p>
                      </div>
                      <span className="shrink-0 font-bold text-text-primary">
                        {leg.odds.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer: Code + Add button */}
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-border-subtle pt-3">
                <button
                  type="button"
                  onClick={() => handleCopyCode(bet.code)}
                  title="Copy booking code"
                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-text-muted transition hover:text-text-primary"
                >
                  <span>
                    Code:{' '}
                    <strong className="text-text-primary">{bet.code}</strong>
                  </span>
                  {copiedCode === bet.code ? (
                    <Check className="h-3 w-3 text-status-success" />
                  ) : (
                    <Copy className="h-3 w-3 text-text-subtle" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleAddToBetslip(bet)}
                  className="h-8 cursor-pointer rounded-[6px] bg-brand-yellow px-3 text-xs font-semibold text-text-primary transition hover:bg-brand-yellow-hover"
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
