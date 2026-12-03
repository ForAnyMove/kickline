import type { IconName } from '@/assets/icons'
import type { OddMarketOutcome } from './casino'

export interface SportPromoCard {
  id: string
  titleHighlight: string
  titleRest?: string
  subtitle: string
  ctaLabel: string
  ctaPath: string
  imageUrl: string
}

export interface SportQuickLink {
  id: string
  label: string
  icon: IconName
  targetId: string
}

export interface RecommendedLeg {
  matchId: string
  pickLabel: string
  matchLabel: string
  outcome: OddMarketOutcome
  odds: number
}

export interface RecommendedBetCard {
  id: string
  totalOdds: number
  boostLabel: string
  code: string
  legs: RecommendedLeg[]
}

export interface SportCategoryTab {
  id: string
  label: string
  icon: IconName
  liveCount?: number
}

export interface TopLeagueChip {
  id: string
  name: string
  country: string
}

export interface SportMatchRow {
  id: string
  homeTeam: string
  awayTeam: string
  isLive: boolean
  scoreOrTime: string
  odds: {
    '1': number
    X: number
    '2': number
  }
  moreMarketsCount: number
  status: 'live' | 'highlights' | 'upcoming' | 'outrights'
}

export interface SportLeagueGroup {
  id: string
  name: string
  country: string
  sportId: string
  matches: SportMatchRow[]
}

export interface BigWinnerItem {
  id: string
  amount: string
  userMask: string
  betType: string
}

export interface SportPageData {
  promoCards: SportPromoCard[]
  quickLinks: SportQuickLink[]
  recommendedBets: RecommendedBetCard[]
  sportCategories: SportCategoryTab[]
  topLeagues: TopLeagueChip[]
  leagues: SportLeagueGroup[]
  recentWinners: BigWinnerItem[]
}
