import { MOCK_CASINO_DATA, MOCK_VIRTUALS_DATA } from '@/mocks/lobbyData'
import { apiRequest, USE_MOCKS } from '@/services/apiClient'
import type { LobbyPageData } from '@/types/lobby'

export interface ILobbyService {
  getCasinoData(): Promise<LobbyPageData>
  getVirtualsData(): Promise<LobbyPageData>
}

class MockLobbyService implements ILobbyService {
  async getCasinoData(): Promise<LobbyPageData> {
    await new Promise((resolve) => setTimeout(resolve, 120))
    return MOCK_CASINO_DATA
  }

  async getVirtualsData(): Promise<LobbyPageData> {
    await new Promise((resolve) => setTimeout(resolve, 120))
    return MOCK_VIRTUALS_DATA
  }
}

class HttpLobbyService implements ILobbyService {
  getCasinoData(): Promise<LobbyPageData> {
    return apiRequest<LobbyPageData>('/casino')
  }

  getVirtualsData(): Promise<LobbyPageData> {
    return apiRequest<LobbyPageData>('/virtuals')
  }
}

export const lobbyService: ILobbyService = USE_MOCKS
  ? new MockLobbyService()
  : new HttpLobbyService()
