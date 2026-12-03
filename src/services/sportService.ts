import { MOCK_SPORT_DATA } from '@/mocks/sportData'
import { apiRequest, USE_MOCKS } from '@/services/apiClient'
import type { SportPageData } from '@/types/sport'

/**
 * Service contract for the Sport page.
 * Switch `VITE_USE_MOCKS=false` in `.env` to fetch from the real REST API.
 */
export interface ISportService {
  getSportData(): Promise<SportPageData>
}

class MockSportService implements ISportService {
  async getSportData(): Promise<SportPageData> {
    await new Promise((resolve) => setTimeout(resolve, 120))
    return MOCK_SPORT_DATA
  }
}

class HttpSportService implements ISportService {
  getSportData(): Promise<SportPageData> {
    return apiRequest<SportPageData>('/sport')
  }
}

export const sportService: ISportService = USE_MOCKS
  ? new MockSportService()
  : new HttpSportService()
