import { useMutation } from '@tanstack/react-query'
import { X } from 'lucide-react'
import { useState } from 'react'
import { homeService } from '@/services/homeService'
import { useAuthStore } from '@/store/authStore'
import { useBetslipStore } from '@/store/betslipStore'

export function BetSlip() {
  const { picks, stake, removePick, clearPicks, setStake } = useBetslipStore()
  const [lastTicketId, setLastTicketId] = useState<string | null>(null)

  const totalOdds =
    picks.length > 0
      ? picks.reduce((acc, pick) => acc * pick.odds, 1)
      : 0

  const possibleWin = picks.length > 0 ? Math.round(stake * totalOdds) : 0

  const placeBetMutation = useMutation({
    mutationFn: () => homeService.placeBet({ picks, stake }),
    onSuccess: (result) => {
      setLastTicketId(result.ticketId)
      clearPicks()
      void useAuthStore.getState().fetchMe()
    },
  })

  const handlePlaceBet = () => {
    if (picks.length === 0 || stake <= 0 || placeBetMutation.isPending) return
    setLastTicketId(null)
    placeBetMutation.mutate()
  }

  return (
    <aside className="overflow-hidden rounded-[10px] border border-border-subtle bg-white shadow-2xs">
      {/* Navy Card Header */}
      <div className="flex h-[49px] items-center justify-between bg-navy-800 px-4">
        <h2 className="text-[15px] font-semibold text-white">Bet slip</h2>
        <span className="text-xs text-brand-indigo">
          {picks.length} {picks.length === 1 ? 'pick' : 'picks'}
        </span>
      </div>

      {/* Picks Area */}
      <div className="border-b border-border-divider">
        {picks.length === 0 ? (
          <div className="flex min-h-[62px] items-center px-4 py-4">
            <p className="text-sm text-text-muted">Tap odds to add a pick.</p>
          </div>
        ) : (
          <ul className="divide-y divide-border-divider">
            {picks.map((pick) => (
              <li
                key={pick.matchId}
                className="flex items-center justify-between gap-2 px-4 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-text-primary">
                    {pick.matchLabel}
                  </p>
                  <p className="text-xs text-text-muted">
                    Pick: <strong className="text-navy-800">{pick.outcome}</strong> @{' '}
                    <span className="font-semibold text-text-primary">
                      {pick.odds.toFixed(2)}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removePick(pick.matchId)}
                  aria-label={`Remove ${pick.matchLabel}`}
                  className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-text-subtle transition hover:bg-surface-page hover:text-text-primary"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Calculation & Stake */}
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-body">Total odds</span>
          <strong className="font-bold text-text-primary">
            {picks.length > 0 ? totalOdds.toFixed(2) : '–'}
          </strong>
        </div>

        <div className="flex items-center justify-between gap-3 text-sm">
          <label htmlFor="betslip-stake" className="text-text-body">
            Stake (₦)
          </label>
          <input
            id="betslip-stake"
            type="number"
            min={0}
            step={100}
            value={stake}
            onChange={(e) => setStake(Number(e.target.value))}
            className="h-9 w-[110px] rounded-[6px] border border-border-strong bg-white px-2.5 text-right text-sm font-semibold text-text-primary focus:border-navy-800 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-text-body">Possible win</span>
          <strong className="text-[16px] font-extrabold text-status-success">
            ₦{possibleWin.toLocaleString()}
          </strong>
        </div>

        <button
          type="button"
          onClick={handlePlaceBet}
          disabled={picks.length === 0 || stake <= 0 || placeBetMutation.isPending}
          className="h-[41px] w-full cursor-pointer rounded-[8px] bg-brand-yellow text-sm font-semibold text-text-primary transition hover:bg-brand-yellow-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {placeBetMutation.isPending ? 'Placing bet...' : 'Place bet'}
        </button>

        {lastTicketId && (
          <p className="rounded-[6px] bg-status-success-soft px-3 py-2 text-xs font-medium text-status-success-text">
            Demo bet placed! Ticket ID: <strong>{lastTicketId}</strong>
          </p>
        )}

        <p className="text-xs text-text-muted">Demo only. Odds are examples.</p>
      </div>
    </aside>
  )
}
