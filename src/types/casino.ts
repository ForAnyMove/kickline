import type { IconName } from '@/assets/icons'

export type NavRouteId =
  | 'home'
  | 'sport'
  | 'live'
  | 'casino'
  | 'slots'
  | 'new'
  | 'crash'
  | 'jackpots'
  | 'exclusives'
  | 'drops-wins'
  | 'live-casino'
  | 'tables'
  | 'instant-games'
  | 'lite-games'
  | 'promotions'

export interface NavItem {
  id: NavRouteId
  label: string
  path: string
  icon: IconName
  casinoCategoryId?: string
}

export interface HeroOffer {
  id: string
  tag: string
  titleHighlight: string
  title: string
  subtitle: string
  ctaLabel: string
  ctaPath: string
  imageUrl: string
  gradientClass?: string
}

export type OddMarketOutcome =
  | '1'
  | 'X'
  | '2'
  | '1X'
  | '12'
  | 'X2'
  | 'Over'
  | 'Under'

export type OddsPlanTier = 'free' | '20k' | '100k' | '5m' | '15m'

export interface OddsSyncMeta {
  hasApiKey: boolean
  planTier: OddsPlanTier
  planLabel: string
  priceLabel: string
  prematchIntervalMinutes: number
  liveIntervalSeconds: number
  frontendPollMs: number
  lastSyncedAt: string | null
  lastLiveSyncAt: string | null
  creditsRemaining: number | null
  syncedLeaguesCount: number
  syncedMatchesCount: number
  isSyncing: boolean
  lastError: string | null
}

export interface OddOption {
  outcome: OddMarketOutcome
  odds: number
}

export interface MatchEvent {
  id: string
  homeTeam: string
  awayTeam: string
  kickoffLabel: string
  isLive: boolean
  liveMinute?: string
  marketLabel: string
  outcomes: OddOption[]
}

export interface GameCategory {
  id: string
  title: string
  countLabel: string
  path: string
  imageUrl: string
  isNew?: boolean
}

export interface PromotionItem {
  id: string
  title: string
  description: string
  ctaLabel: string
  ctaPath: string
  imageUrl: string
}

export interface AppDownloadBanner {
  title: string
  description: string
  ctaLabel: string
  downloadUrl: string
  imageUrl: string
}

export interface HomePageData {
  heroOffers: HeroOffer[]
  featuredMatches: MatchEvent[]
  gameCategories: GameCategory[]
  promotions: PromotionItem[]
  appBanner: AppDownloadBanner
  paymentMethods: string[]
  syncMeta?: OddsSyncMeta
}

export interface BetPick {
  matchId: string
  matchLabel: string
  outcome: OddMarketOutcome
  odds: number
  totalLine?: number
}

export interface PlaceBetPayload {
  picks: BetPick[]
  stake: number
}

export interface PlaceBetResult {
  ticketId: string
  totalOdds: number
  stake: number
  possibleWin: number
  placedAt: string
}

export type BetSettlementStatus = 'pending' | 'won' | 'lost' | 'void'

export interface UserBetTicketPick {
  id: string
  matchId: string
  matchLabel: string
  outcome: OddMarketOutcome
  totalLine?: number
  odds: number
}

export interface UserBetTicket {
  id: string
  ticketId: string
  totalOdds: number
  stake: number
  possibleWin: number
  status: BetSettlementStatus
  settledAt?: string | null
  createdAt: string
  picks: UserBetTicketPick[]
}
