import { MOCK_SPORT_DATA } from '@/mocks/sportData'
import { apiRequest, USE_MOCKS } from '@/services/apiClient'
import type { OddsPlanTier, OddsSyncMeta } from '@/types/casino'
import type { OddsTierPresetItem, SportPageData } from '@/types/sport'

export interface SyncStatusResponse {
  syncMeta: OddsSyncMeta
  tierPresets: OddsTierPresetItem[]
}

/**
 * Service contract for the Sport page.
 * Switch `VITE_USE_MOCKS=false` in `.env` to fetch from the real REST API.
 */
export interface ISportService {
  getSportData(): Promise<SportPageData>
  syncOddsNow(): Promise<SyncStatusResponse>
  setPlanTier(tier: OddsPlanTier, syncNow?: boolean): Promise<SyncStatusResponse>
}

class MockSportService implements ISportService {
  async getSportData(): Promise<SportPageData> {
    await new Promise((resolve) => setTimeout(resolve, 120))
    return MOCK_SPORT_DATA
  }

  async syncOddsNow(): Promise<SyncStatusResponse> {
    await new Promise((resolve) => setTimeout(resolve, 150))
    throw new Error('Switch VITE_USE_MOCKS=false to sync with The Odds API')
  }

  async setPlanTier(): Promise<SyncStatusResponse> {
    await new Promise((resolve) => setTimeout(resolve, 150))
    throw new Error('Switch VITE_USE_MOCKS=false to change Odds API plan tier')
  }
}

class HttpSportService implements ISportService {
  getSportData(): Promise<SportPageData> {
    return apiRequest<SportPageData>('/sport')
  }

  syncOddsNow(): Promise<SyncStatusResponse> {
    return apiRequest<SyncStatusResponse>('/sport/sync', {
      method: 'POST',
    })
  }

  setPlanTier(
    tier: OddsPlanTier,
    syncNow = false
  ): Promise<SyncStatusResponse> {
    return apiRequest<SyncStatusResponse>('/sport/plan-tier', {
      method: 'POST',
      body: JSON.stringify({ tier, syncNow }),
    })
  }
}

export const sportService: ISportService = USE_MOCKS
  ? new MockSportService()
  : new HttpSportService()
