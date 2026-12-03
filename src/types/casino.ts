export type NavRouteId =
  | 'home'
  | 'sport'
  | 'live'
  | 'aviator'
  | 'casino'
  | 'crash'
  | 'quick-games'
  | 'live-casino'
  | 'slots'
  | 'lucky-numbers'
  | 'esports'
  | 'virtuals'
  | 'promotions'

export interface NavItem {
  id: NavRouteId
  label: string
  path: string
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

export type OddMarketOutcome = '1' | 'X' | '2'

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
}

export interface BetPick {
  matchId: string
  matchLabel: string
  outcome: OddMarketOutcome
  odds: number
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
