import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, Copy, X } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { USE_MOCKS } from '@/services/apiClient'
import { homeService } from '@/services/homeService'
import { useAuthStore } from '@/store/authStore'
import { useBetslipStore } from '@/store/betslipStore'
import type { BetSettlementStatus, OddMarketOutcome } from '@/types/casino'

function formatOutcomeLabel(outcome: OddMarketOutcome, totalLine?: number) {
  if (
    totalLine !== undefined &&
    (outcome === 'Over' || outcome === 'Under')
  ) {
    return `${outcome} ${totalLine}`
  }
  return outcome
}

function statusBadgeClass(status: BetSettlementStatus) {
  switch (status) {
    case 'won':
      return 'bg-status-success-bg text-status-success-dark'
    case 'lost':
      return 'bg-red-500/10 text-status-danger'
    case 'void':
      return 'bg-surface-page text-text-muted'
    default:
      return 'bg-amber-500/15 text-amber-800'
  }
}

export function BetSlip() {
  const queryClient = useQueryClient()
  const {
    picks,
    stake,
    activeTab,
    setActiveTab,
    addMultiplePicks,
    removePick,
    clearPicks,
    setStake,
  } = useBetslipStore()
  const { user, openAuthModal } = useAuthStore()

  const [lastTicketId, setLastTicketId] = useState<string | null>(null)
  const [bookingCode, setBookingCode] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const totalOdds =
    picks.length > 0 ? picks.reduce((acc, pick) => acc * pick.odds, 1) : 0
  const possibleWin = picks.length > 0 ? Math.round(stake * totalOdds) : 0

  const myBetsQuery = useQuery({
    queryKey: ['my-bets', user?.id ?? 'guest'],
    queryFn: () => homeService.getMyBets(),
    enabled: activeTab === 'my-bets' && (USE_MOCKS || Boolean(user)),
  })

  const placeBetMutation = useMutation({
    mutationFn: () => homeService.placeBet({ picks, stake }),
    onSuccess: (result) => {
      setLastTicketId(result.ticketId)
      clearPicks()
      void useAuthStore.getState().fetchMe()
      void queryClient.invalidateQueries({ queryKey: ['my-bets'] })
    },
  })

  const loadCodeMutation = useMutation({
    mutationFn: (code: string) => homeService.loadBookingCode(code),
    onSuccess: (result) => {
      addMultiplePicks(result.picks)
      setBookingCode('')
      setLastTicketId(null)
    },
  })

  const handlePlaceBet = () => {
    if (picks.length === 0 || stake <= 0 || placeBetMutation.isPending) return
    if (!USE_MOCKS && !user) {
      openAuthModal('login')
      return
    }
    setLastTicketId(null)
    placeBetMutation.mutate()
  }

  const handleLoadCode = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = bookingCode.trim()
    if (!trimmed || loadCodeMutation.isPending) return
    loadCodeMutation.mutate(trimmed)
  }

  const handleCopyTicket = (ticketId: string) => {
    void navigator.clipboard?.writeText(ticketId)
    setCopiedId(ticketId)
    setTimeout(() => {
      setCopiedId((prev) => (prev === ticketId ? null : prev))
    }, 1600)
  }

  return (
    <aside className="overflow-hidden rounded-[10px] border border-border-subtle bg-white shadow-2xs">
      {/* Navy Card Header with Bet slip | My bets Switcher */}
      <div className="flex h-[49px] items-center justify-between bg-navy-800 px-3">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('slip')}
            className={[
              'flex h-8 cursor-pointer items-center gap-1.5 rounded-[6px] px-2.5 text-[13px] font-semibold transition',
              activeTab === 'slip'
                ? 'bg-white/15 text-white'
                : 'text-white/70 hover:text-white',
            ].join(' ')}
          >
            <span>Bet slip</span>
            <span className="inline-flex h-4.5 min-w-5 items-center justify-center rounded-full bg-brand-yellow px-1 text-[10px] font-bold text-text-primary">
              {picks.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('my-bets')}
            className={[
              'flex h-8 cursor-pointer items-center rounded-[6px] px-2.5 text-[13px] font-semibold transition',
              activeTab === 'my-bets'
                ? 'bg-white/15 text-white'
                : 'text-white/70 hover:text-white',
            ].join(' ')}
          >
            My bets
          </button>
        </div>

        {activeTab === 'slip' && picks.length > 0 && (
          <button
            type="button"
            onClick={clearPicks}
            className="cursor-pointer text-[11px] font-medium text-brand-indigo transition hover:text-white"
          >
            Clear
          </button>
        )}
      </div>

      {activeTab === 'slip' ? (
        <>
          {/* Picks Area / Booking Code Loader */}
          <div className="border-b border-border-divider">
            {picks.length === 0 ? (
              <div className="space-y-3 px-4 py-4">
                <p className="text-sm text-text-muted">
                  Tap odds to add a pick, or load a booking code.
                </p>

                <form onSubmit={handleLoadCode} className="flex gap-1.5">
                  <input
                    type="text"
                    value={bookingCode}
                    onChange={(e) => {
                      setBookingCode(e.target.value)
                      if (loadCodeMutation.isError) loadCodeMutation.reset()
                    }}
                    placeholder="Booking code (e.g. KL1...)"
                    className="h-9 min-w-0 flex-1 rounded-[6px] border border-border-strong bg-surface-soft px-2.5 text-xs font-medium uppercase text-text-primary placeholder:normal-case placeholder:text-text-subtle focus:border-navy-800 focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!bookingCode.trim() || loadCodeMutation.isPending}
                    className="h-9 shrink-0 cursor-pointer rounded-[6px] bg-navy-800 px-3 text-xs font-semibold text-white transition hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loadCodeMutation.isPending ? '...' : 'Load'}
                  </button>
                </form>

                {loadCodeMutation.isError && (
                  <p className="text-xs text-status-danger">
                    {loadCodeMutation.error instanceof Error
                      ? loadCodeMutation.error.message
                      : 'Invalid booking code'}
                  </p>
                )}
              </div>
            ) : (
              <ul className="max-h-[260px] divide-y divide-border-divider overflow-y-auto">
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
                        Pick:{' '}
                        <strong className="text-navy-800">
                          {formatOutcomeLabel(pick.outcome, pick.totalLine)}
                        </strong>{' '}
                        @{' '}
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
                ₦{possibleWin.toLocaleString('en-US')}
              </strong>
            </div>

            <button
              type="button"
              onClick={handlePlaceBet}
              disabled={
                picks.length === 0 || stake <= 0 || placeBetMutation.isPending
              }
              className="h-[41px] w-full cursor-pointer rounded-[8px] bg-brand-yellow text-sm font-semibold text-text-primary transition hover:bg-brand-yellow-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {placeBetMutation.isPending ? 'Placing bet...' : 'Place bet'}
            </button>

            {placeBetMutation.isError && (
              <p className="rounded-[6px] border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-status-danger">
                {placeBetMutation.error instanceof Error
                  ? placeBetMutation.error.message
                  : 'Failed to place bet'}
              </p>
            )}

            {lastTicketId && (
              <div className="space-y-1.5 rounded-[6px] bg-status-success-soft px-3 py-2.5 text-xs font-medium text-status-success-text">
                <div className="flex items-center justify-between">
                  <span>
                    Bet placed! Ticket: <strong>{lastTicketId}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyTicket(lastTicketId)}
                    className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold underline"
                  >
                    {copiedId === lastTicketId ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('my-bets')}
                  className="cursor-pointer text-[11px] font-bold underline"
                >
                  View in My bets →
                </button>
              </div>
            )}

            {USE_MOCKS && (
              <p className="text-xs text-text-muted">
                Demo only. Odds are examples.
              </p>
            )}
          </div>
        </>
      ) : (
        /* My Bets History Tab */
        <div className="p-4">
          {!USE_MOCKS && !user ? (
            <div className="space-y-3 py-4 text-center">
              <p className="text-xs text-text-muted">
                Log in to view your active and settled bets.
              </p>
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="h-9 cursor-pointer rounded-[8px] bg-brand-yellow px-4 text-xs font-semibold text-text-primary transition hover:bg-brand-yellow-hover"
              >
                Log in
              </button>
            </div>
          ) : myBetsQuery.isLoading ? (
            <div className="space-y-2.5">
              <div className="h-20 animate-pulse rounded-[8px] bg-border-subtle" />
              <div className="h-20 animate-pulse rounded-[8px] bg-border-subtle" />
            </div>
          ) : myBetsQuery.isError ? (
            <p className="py-4 text-center text-xs text-status-danger">
              Failed to load bet history.
            </p>
          ) : !myBetsQuery.data || myBetsQuery.data.length === 0 ? (
            <div className="space-y-2 py-5 text-center">
              <p className="text-sm font-medium text-text-body">
                No bets placed yet
              </p>
              <p className="text-xs text-text-muted">
                Select odds on any match to create your first ticket.
              </p>
            </div>
          ) : (
            <div className="max-h-[420px] space-y-3 overflow-y-auto pr-0.5">
              {myBetsQuery.data.map((ticket) => (
                <div
                  key={ticket.id}
                  className="rounded-[8px] border border-border-subtle bg-surface-soft p-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-border-divider pb-2">
                    <button
                      type="button"
                      onClick={() => handleCopyTicket(ticket.ticketId)}
                      title="Copy ticket booking code"
                      className="inline-flex cursor-pointer items-center gap-1 font-bold text-text-primary hover:text-navy-800"
                    >
                      <span>{ticket.ticketId}</span>
                      {copiedId === ticket.ticketId ? (
                        <Check className="h-3 w-3 text-status-success" />
                      ) : (
                        <Copy className="h-3 w-3 text-text-subtle" />
                      )}
                    </button>

                    <span
                      className={`rounded-[4px] px-2 py-0.5 text-[10px] font-bold uppercase ${statusBadgeClass(ticket.status)}`}
                    >
                      {ticket.status}
                    </span>
                  </div>

                  <ul className="my-2 space-y-1.5">
                    {ticket.picks.map((p) => (
                      <li
                        key={p.id}
                        className="flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium text-text-primary">
                            {p.matchLabel}
                          </p>
                          <p className="text-[11px] text-text-muted">
                            Pick:{' '}
                            <strong className="text-navy-800">
                              {formatOutcomeLabel(p.outcome, p.totalLine)}
                            </strong>
                          </p>
                        </div>
                        <span className="shrink-0 font-bold text-text-primary">
                          {p.odds.toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-1 border-t border-border-divider pt-2 text-[11px]">
                    <span className="text-text-muted">
                      Stake:{' '}
                      <strong className="text-text-primary">
                        ₦{ticket.stake.toLocaleString('en-US')}
                      </strong>{' '}
                      · Odds:{' '}
                      <strong className="text-text-primary">
                        {ticket.totalOdds.toFixed(2)}
                      </strong>
                    </span>
                    <span className="font-bold text-status-success">
                      Win: ₦{ticket.possibleWin.toLocaleString('en-US')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </aside>
  )
}
