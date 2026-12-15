import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useBetslipStore } from '@/store/betslipStore'
import type { OddMarketOutcome } from '@/types/casino'
import type {
  SportLeagueGroup,
  SportMarketType,
  SportMatchRow,
} from '@/types/sport'

interface SportLeagueAccordionProps {
  league: SportLeagueGroup
  activeMarket?: SportMarketType
  onOpenMatch?: (match: SportMatchRow, league: SportLeagueGroup) => void
}

const OUTCOMES_1X2: ('1' | 'X' | '2')[] = ['1', 'X', '2']
const OUTCOMES_DC: ('1X' | '12' | 'X2')[] = ['1X', '12', 'X2']

function resolveDoubleChance(match: SportMatchRow) {
  if (match.doubleChance !== undefined) return match.doubleChance
  const o1 = match.odds['1']
  const oX = match.odds.X
  const o2 = match.odds['2']
  if (!oX || oX <= 1 || o1 <= 1 || o2 <= 1) return null

  const p1 = 1 / o1
  const pX = 1 / oX
  const p2 = 1 / o2
  const sum = p1 + pX + p2
  const f1 = p1 / sum
  const fX = pX / sum
  const f2 = p2 / sum
  const margin = 1.05
  const toOdd = (prob: number) =>
    Math.max(1.01, Number((1 / Math.min(0.98, prob * margin)).toFixed(2)))

  return {
    '1X': toOdd(f1 + fX),
    '12': toOdd(f1 + f2),
    X2: toOdd(fX + f2),
  }
}

export function SportLeagueAccordion({
  league,
  activeMarket = '1X2',
  onOpenMatch,
}: SportLeagueAccordionProps) {
  const [isOpen, setIsOpen] = useState(true)
  const picks = useBetslipStore((state) => state.picks)
  const togglePick = useBetslipStore((state) => state.togglePick)

  const headerColumns =
    activeMarket === '1X2'
      ? ['1', 'X', '2']
      : activeMarket === 'Double Chance'
        ? ['1X', '12', 'X2']
        : ['Line', 'Over', 'Under']

  const renderOddButton = (
    matchId: string,
    matchLabel: string,
    outcome: OddMarketOutcome,
    oddsValue: number | null | undefined,
    selectedOutcome?: OddMarketOutcome,
    totalLine?: number
  ) => {
    if (oddsValue === null || oddsValue === undefined || oddsValue <= 0) {
      return (
        <span
          key={outcome}
          className="flex h-[38px] w-[68px] select-none items-center justify-center rounded-[6px] border border-border-subtle bg-surface-soft text-[13px] font-semibold text-text-subtle"
          title="Not available for this match"
        >
          —
        </span>
      )
    }

    const isSelected = selectedOutcome === outcome
    return (
      <button
        key={outcome}
        type="button"
        onClick={() =>
          togglePick({
            matchId,
            matchLabel,
            outcome,
            odds: oddsValue,
            ...(totalLine !== undefined ? { totalLine } : {}),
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
  }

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
          {/* Market Header Row */}
          <div className="hidden items-center justify-end border-b border-border-divider px-4 py-2 text-[11px] font-semibold text-text-muted sm:flex">
            <div className="flex items-center gap-1.5 pr-[46px]">
              {headerColumns.map((col) => (
                <span key={col} className="w-[68px] text-center">
                  {col}
                </span>
              ))}
            </div>
          </div>

          {/* Match Rows */}
          <div className="divide-y divide-border-divider">
            {league.matches.map((match) => {
              const matchLabel = `${match.homeTeam} vs ${match.awayTeam}`
              const selectedPick = picks.find((p) => p.matchId === match.id)
              const dc =
                activeMarket === 'Double Chance'
                  ? resolveDoubleChance(match)
                  : null

              return (
                <div
                  key={match.id}
                  className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  {/* Teams & Live/Time */}
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpenMatch?.(match, league)}
                      className="max-w-full cursor-pointer truncate text-left text-[14px] font-semibold text-text-primary transition hover:text-navy-800 hover:underline"
                    >
                      {matchLabel}
                    </button>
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
                    {activeMarket === '1X2' &&
                      OUTCOMES_1X2.map((outcome) =>
                        renderOddButton(
                          match.id,
                          matchLabel,
                          outcome,
                          match.odds[outcome],
                          selectedPick?.outcome
                        )
                      )}

                    {activeMarket === 'Double Chance' &&
                      OUTCOMES_DC.map((outcome) =>
                        renderOddButton(
                          match.id,
                          matchLabel,
                          outcome,
                          dc ? dc[outcome] : null,
                          selectedPick?.outcome
                        )
                      )}

                    {activeMarket === 'Total Goals' && (
                      <>
                        <span className="flex h-[38px] w-[68px] select-none items-center justify-center rounded-[6px] border border-border-subtle bg-surface-soft text-[12px] font-bold text-navy-800">
                          {match.totals ? match.totals.line : '—'}
                        </span>
                        {renderOddButton(
                          match.id,
                          matchLabel,
                          'Over',
                          match.totals?.over ?? null,
                          selectedPick?.outcome,
                          match.totals?.line
                        )}
                        {renderOddButton(
                          match.id,
                          matchLabel,
                          'Under',
                          match.totals?.under ?? null,
                          selectedPick?.outcome,
                          match.totals?.line
                        )}
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenMatch?.(match, league)}
                      title="View all markets for this match"
                      className="flex h-[38px] min-w-[42px] cursor-pointer items-center justify-center rounded-[6px] px-1.5 text-xs font-bold text-navy-800 transition hover:bg-surface-active-tint"
                    >
                      +{match.moreMarketsCount}
                    </button>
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
