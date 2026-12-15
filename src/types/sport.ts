import type { IconName } from '@/assets/icons'
import type { OddMarketOutcome, OddsPlanTier, OddsSyncMeta } from './casino'

export type SportMarketType = '1X2' | 'Total Goals' | 'Double Chance'

export interface OddsTierPresetItem {
  tier: OddsPlanTier
  label: string
  priceLabel: string
  monthlyCredits: number
  prematchIntervalMinutes: number
  liveIntervalSeconds: number
  maxLeaguesTotal: number
  frontendPollMs: number
}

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
  sportId?: string
}

export interface SportMatchRow {
  id: string
  homeTeam: string
  awayTeam: string
  isLive: boolean
  scoreOrTime: string
  commenceTime?: string
  odds: {
    '1': number
    X: number | null
    '2': number
  }
  doubleChance?: {
    '1X': number
    '12': number
    X2: number
  } | null
  totals?: {
    line: number
    over: number
    under: number
  } | null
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
  syncMeta?: OddsSyncMeta
  tierPresets?: OddsTierPresetItem[]
}
