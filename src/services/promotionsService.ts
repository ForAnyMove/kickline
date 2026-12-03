import { MOCK_PROMOTIONS_DATA } from '@/mocks/promotionsData'
import { apiRequest, USE_MOCKS } from '@/services/apiClient'
import type { PromotionsPageData } from '@/types/promotions'

export interface IPromotionsService {
  getPromotionsData(): Promise<PromotionsPageData>
}

class MockPromotionsService implements IPromotionsService {
  async getPromotionsData(): Promise<PromotionsPageData> {
    await new Promise((resolve) => setTimeout(resolve, 120))
    return MOCK_PROMOTIONS_DATA
  }
}

class HttpPromotionsService implements IPromotionsService {
  getPromotionsData(): Promise<PromotionsPageData> {
    return apiRequest<PromotionsPageData>('/promotions')
  }
}

export const promotionsService: IPromotionsService = USE_MOCKS
  ? new MockPromotionsService()
  : new HttpPromotionsService()
