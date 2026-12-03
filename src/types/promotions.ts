import type { IconName } from '@/assets/icons'

export type PromotionFilterId = 'all' | 'new' | 'sport' | 'casino' | 'features'

export interface PromotionFilterTab {
  id: PromotionFilterId
  label: string
  icon: IconName
}

export interface PromotionOfferCard {
  id: string
  category: 'sport' | 'casino'
  tags: PromotionFilterId[]
  badge: string
  titleHighlight: string
  titleRest: string
  description: string
  ctaLabel: string
  ctaPath: string
  imageUrl: string
}

export interface PromotionsPageData {
  filters: PromotionFilterTab[]
  sportPromotions: PromotionOfferCard[]
  casinoPromotions: PromotionOfferCard[]
  disclaimer: string
}
