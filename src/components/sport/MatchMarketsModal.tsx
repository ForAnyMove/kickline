import { X } from 'lucide-react'
import { useBetslipStore } from '@/store/betslipStore'
import type { OddMarketOutcome } from '@/types/casino'
import type { SportMatchRow } from '@/types/sport'

interface MatchMarketsModalProps {
  match: SportMatchRow | null
  leagueName?: string
  leagueCountry?: string
  onClose: () => void
}

function computeDoubleChanceFallback(match: SportMatchRow) {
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

export function MatchMarketsModal({
  match,
  leagueName,
  leagueCountry,
  onClose,
}: MatchMarketsModalProps) {
  const picks = useBetslipStore((state) => state.picks)
  const togglePick = useBetslipStore((state) => state.togglePick)
  const openDrawer = useBetslipStore((state) => state.openDrawer)

  if (!match) return null

  const matchLabel = `${match.homeTeam} vs ${match.awayTeam}`
  const selectedPick = picks.find((p) => p.matchId === match.id)
  const dc = computeDoubleChanceFallback(match)
  const hasDraw = match.odds.X !== null && match.odds.X !== undefined

  const renderMarketOption = (
    label: string,
    outcome: OddMarketOutcome,
    odds: number,
    totalLine?: number
  ) => {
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
            odds,
            ...(totalLine !== undefined ? { totalLine } : {}),
          })
        }
        className={[
          'flex cursor-pointer items-center justify-between rounded-[8px] border px-3.5 py-2.5 text-left transition',
          isSelected
            ? 'border-navy-800 bg-navy-800 text-white'
            : 'border-border-subtle bg-surface-soft text-text-primary hover:border-border-strong hover:bg-white',
        ].join(' ')}
      >
        <span
          className={[
            'truncate pr-2 text-xs font-medium',
            isSelected ? 'text-white/90' : 'text-text-body',
          ].join(' ')}
        >
          {label}
        </span>
        <span
          className={[
            'shrink-0 text-sm font-bold',
            isSelected ? 'text-brand-yellow' : 'text-text-primary',
          ].join(' ')}
        >
          {odds.toFixed(2)}
        </span>
      </button>
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-border-subtle bg-surface-page shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Navy Match Header */}
        <div className="bg-navy-950 px-5 py-4 text-white">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              {leagueName && (
                <p className="text-xs font-medium text-brand-indigo">
                  {leagueName}
                  {leagueCountry ? ` · ${leagueCountry}` : ''}
                </p>
              )}
              <h2 className="mt-1 text-base font-bold leading-snug sm:text-lg">
                {matchLabel}
              </h2>
              <div className="mt-1.5 flex items-center gap-2">
                {match.isLive && (
                  <span className="inline-flex items-center rounded-[4px] bg-status-live px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                    LIVE
                  </span>
                )}
                <span className="text-xs text-white/75">
                  {match.scoreOrTime}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close match markets"
              className="cursor-pointer rounded-md p-1 text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Markets Body */}
        <div className="max-h-[70vh] space-y-4 overflow-y-auto p-4">
          {/* 1. Match Winner (1X2 or 1-2) */}
          <div className="rounded-[10px] border border-border-subtle bg-white p-3.5">
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wide text-navy-800">
              {hasDraw ? 'Match Result (1X2)' : 'Match Winner'}
            </h3>
            <div
              className={`grid gap-2 ${hasDraw ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}
            >
              {renderMarketOption(`1 · ${match.homeTeam}`, '1', match.odds['1'])}
              {hasDraw &&
                match.odds.X !== null &&
                renderMarketOption('X · Draw', 'X', match.odds.X)}
              {renderMarketOption(`2 · ${match.awayTeam}`, '2', match.odds['2'])}
            </div>
          </div>

          {/* 2. Double Chance */}
          {dc && (
            <div className="rounded-[10px] border border-border-subtle bg-white p-3.5">
              <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wide text-navy-800">
                Double Chance
              </h3>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {renderMarketOption(
                  `1X · ${match.homeTeam} or Draw`,
                  '1X',
                  dc['1X']
                )}
                {renderMarketOption('12 · Any Team Wins', '12', dc['12'])}
                {renderMarketOption(
                  `X2 · Draw or ${match.awayTeam}`,
                  'X2',
                  dc.X2
                )}
              </div>
            </div>
          )}

          {/* 3. Totals (Over / Under) */}
          <div className="rounded-[10px] border border-border-subtle bg-white p-3.5">
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wide text-navy-800">
              {match.totals
                ? `Total (Line ${match.totals.line})`
                : 'Total Over / Under'}
            </h3>
            {match.totals ? (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {renderMarketOption(
                  `Over ${match.totals.line}`,
                  'Over',
                  match.totals.over,
                  match.totals.line
                )}
                {renderMarketOption(
                  `Under ${match.totals.line}`,
                  'Under',
                  match.totals.under,
                  match.totals.line
                )}
              </div>
            ) : (
              <p className="text-xs text-text-muted">
                Totals line is not currently offered for this event.
              </p>
            )}
          </div>
        </div>

        {/* Footer Quick Betslip Bar */}
        <div className="flex items-center justify-between border-t border-border-divider bg-white px-4 py-3">
          <span className="text-xs text-text-muted">
            {picks.length} {picks.length === 1 ? 'selection' : 'selections'} in
            betslip
          </span>
          <button
            type="button"
            onClick={() => {
              onClose()
              openDrawer('slip')
            }}
            className="h-9 cursor-pointer rounded-[8px] bg-brand-yellow px-4 text-xs font-semibold text-text-primary transition hover:bg-brand-yellow-hover"
          >
            Open Betslip ({picks.length})
          </button>
        </div>
      </div>
    </div>
  )
}
