import { MOCK_HOME_DATA } from '@/mocks/homeData'
import { MOCK_SPORT_DATA } from '@/mocks/sportData'
import { apiRequest, USE_MOCKS } from '@/services/apiClient'
import type {
  BetPick,
  BetSettlementStatus,
  HomePageData,
  OddMarketOutcome,
  PlaceBetPayload,
  PlaceBetResult,
  UserBetTicket,
} from '@/types/casino'

export interface BookingCodeResponse {
  code: string
  picks: BetPick[]
}

/**
 * Service contract for Home page & Bet Slip operations.
 * Switch `VITE_USE_MOCKS=false` in `.env` to use the real REST API.
 */
export interface IHomeService {
  getHomeData(): Promise<HomePageData>
  placeBet(payload: PlaceBetPayload): Promise<PlaceBetResult>
  getMyBets(): Promise<UserBetTicket[]>
  loadBookingCode(code: string): Promise<BookingCodeResponse>
}

class MockHomeService implements IHomeService {
  private mockBets: UserBetTicket[] = []

  async getHomeData(): Promise<HomePageData> {
    await new Promise((resolve) => setTimeout(resolve, 120))
    return MOCK_HOME_DATA
  }

  async placeBet(payload: PlaceBetPayload): Promise<PlaceBetResult> {
    await new Promise((resolve) => setTimeout(resolve, 250))
    const totalOdds = Number(
      payload.picks.reduce((acc, pick) => acc * pick.odds, 1).toFixed(2)
    )
    const ticketId = `KL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    const possibleWin = Math.round(payload.stake * totalOdds)
    const placedAt = new Date().toISOString()

    this.mockBets.unshift({
      id: ticketId,
      ticketId,
      totalOdds,
      stake: payload.stake,
      possibleWin,
      status: 'pending',
      createdAt: placedAt,
      picks: payload.picks.map((p, idx) => ({
        id: `${ticketId}-${idx}`,
        matchId: p.matchId,
        matchLabel: p.matchLabel,
        outcome: p.outcome,
        totalLine: p.totalLine,
        odds: p.odds,
      })),
    })

    return {
      ticketId,
      totalOdds,
      stake: payload.stake,
      possibleWin,
      placedAt,
    }
  }

  async getMyBets(): Promise<UserBetTicket[]> {
    await new Promise((resolve) => setTimeout(resolve, 100))
    return this.mockBets
  }

  async loadBookingCode(code: string): Promise<BookingCodeResponse> {
    await new Promise((resolve) => setTimeout(resolve, 150))
    const upper = code.trim().toUpperCase()
    const rec = MOCK_SPORT_DATA.recommendedBets.find(
      (b) => b.code.toUpperCase() === upper
    )
    if (rec) {
      return {
        code: rec.code,
        picks: rec.legs.map((l) => ({
          matchId: l.matchId,
          matchLabel: `${l.matchLabel} (${l.pickLabel})`,
          outcome: l.outcome,
          odds: l.odds,
        })),
      }
    }
    const ticket = this.mockBets.find(
      (t) => t.ticketId.toUpperCase() === upper
    )
    if (ticket) {
      return {
        code: ticket.ticketId,
        picks: ticket.picks.map((p) => ({
          matchId: p.matchId,
          matchLabel: p.matchLabel,
          outcome: p.outcome,
          odds: p.odds,
          totalLine: p.totalLine,
        })),
      }
    }
    throw new Error(`Booking code "${upper}" not found`)
  }
}

interface RawServerBetRow {
  id: string
  ticket_id: string
  total_odds: number | string
  stake: number | string
  possible_win: number | string
  status?: BetSettlementStatus
  settled_at?: string | null
  created_at: string
  bet_picks?: {
    id: string
    match_id: string
    match_label: string
    outcome: OddMarketOutcome
    total_line?: number | string | null
    odds: number | string
  }[]
}

class HttpHomeService implements IHomeService {
  getHomeData(): Promise<HomePageData> {
    return apiRequest<HomePageData>('/home')
  }

  placeBet(payload: PlaceBetPayload): Promise<PlaceBetResult> {
    return apiRequest<PlaceBetResult>('/bets', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  }

  async getMyBets(): Promise<UserBetTicket[]> {
    const res = await apiRequest<{ bets: RawServerBetRow[] }>('/bets/my')
    return (res.bets ?? []).map((b) => ({
      id: b.id,
      ticketId: b.ticket_id,
      totalOdds: Number(b.total_odds),
      stake: Number(b.stake),
      possibleWin: Number(b.possible_win),
      status: b.status ?? 'pending',
      settledAt: b.settled_at ?? null,
      createdAt: b.created_at,
      picks: (b.bet_picks ?? []).map((p) => ({
        id: p.id,
        matchId: p.match_id,
        matchLabel: p.match_label,
        outcome: p.outcome,
        ...(p.total_line !== null && p.total_line !== undefined
          ? { totalLine: Number(p.total_line) }
          : {}),
        odds: Number(p.odds),
      })),
    }))
  }

  loadBookingCode(code: string): Promise<BookingCodeResponse> {
    return apiRequest<BookingCodeResponse>(
      `/sport/booking-code/${encodeURIComponent(code.trim())}`
    )
  }
}

export const homeService: IHomeService = USE_MOCKS
  ? new MockHomeService()
  : new HttpHomeService()
