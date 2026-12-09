import type { IconName } from '@/assets/icons'

export interface LobbyWinnerItem {
  id: string
  userMask: string
  amount: string
  accentColor: string
}

export interface LobbyGameCard {
  id: string
  title: string
  provider: string
  gradient: string
  imageUrl?: string
  isNew?: boolean
}

export interface LobbyCategorySection {
  id: string
  title: string
  headerTitle: string
  countLabel: string
  imageUrl: string
  games: LobbyGameCard[]
  icon: IconName
}

export interface LobbyPageData {
  heroOffers: import('./casino').HeroOffer[]
  winners: LobbyWinnerItem[]
  sections: LobbyCategorySection[]
  seoTitle: string
  seoSummary: string
  seoMoreText: string
}
