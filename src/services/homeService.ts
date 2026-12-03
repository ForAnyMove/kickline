import { MOCK_HOME_DATA } from '@/mocks/homeData'
import { apiRequest, USE_MOCKS } from '@/services/apiClient'
import type { HomePageData, PlaceBetPayload, PlaceBetResult } from '@/types/casino'

/**
 * Service contract for Home page & Bet Slip operations.
 * Switch `VITE_USE_MOCKS=false` in `.env` to use the real REST API.
 */
export interface IHomeService {
  getHomeData(): Promise<HomePageData>
  placeBet(payload: PlaceBetPayload): Promise<PlaceBetResult>
}

class MockHomeService implements IHomeService {
  async getHomeData(): Promise<HomePageData> {
    // Simulate lightweight network latency for realistic loading states
    await new Promise((resolve) => setTimeout(resolve, 120))
    return MOCK_HOME_DATA
  }

  async placeBet(payload: PlaceBetPayload): Promise<PlaceBetResult> {
    await new Promise((resolve) => setTimeout(resolve, 250))
    const totalOdds = payload.picks.reduce((acc, pick) => acc * pick.odds, 1)
    return {
      ticketId: `KL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      totalOdds: Number(totalOdds.toFixed(2)),
      stake: payload.stake,
      possibleWin: Math.round(payload.stake * totalOdds),
      placedAt: new Date().toISOString(),
    }
  }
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
}

export const homeService: IHomeService = USE_MOCKS
  ? new MockHomeService()
  : new HttpHomeService()
