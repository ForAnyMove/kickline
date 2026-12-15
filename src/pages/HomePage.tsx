import { useQuery } from '@tanstack/react-query'
import { AppBanner } from '@/components/home/AppBanner'
import { BetSlip } from '@/components/home/BetSlip'
import { FeaturedMatches } from '@/components/home/FeaturedMatches'
import { GamesSection } from '@/components/home/GamesSection'
import { HeroCarousel } from '@/components/home/HeroCarousel'
import { PromotionsSection } from '@/components/home/PromotionsSection'
import { homeService } from '@/services/homeService'

export function HomePage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['home-data'],
    queryFn: () => homeService.getHomeData(),
    refetchInterval: (query) =>
      query.state.data?.syncMeta?.frontendPollMs || false,
  })

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6">
        <div className="h-[384px] animate-pulse rounded-[12px] bg-border-subtle" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_340px]">
          <div className="h-[410px] animate-pulse rounded-[10px] bg-border-subtle" />
          <div className="h-[337px] animate-pulse rounded-[10px] bg-border-subtle" />
        </div>
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-12 text-center">
        <p className="text-sm font-medium text-status-danger">
          Failed to load home page data.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1200px] space-y-3.5 px-4 pt-0 pb-4 sm:space-y-6 sm:pt-5">
      {/* Hero Banner Carousel */}
      <HeroCarousel offers={data.heroOffers} />

      {/* Featured Matches + Bet Slip */}
      <section
        aria-label="Sportsbook featured matches and bet slip"
        className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[1fr_310px] xl:grid-cols-[1fr_340px]"
      >
        <FeaturedMatches matches={data.featuredMatches} />
        <BetSlip />
      </section>

      {/* Games Categories */}
      <GamesSection categories={data.gameCategories} />

      {/* Promotions */}
      <PromotionsSection promotions={data.promotions} />

      {/* App Download Banner */}
      <AppBanner banner={data.appBanner} />

      {/* Payment Methods Strip */}
      <div className="flex h-[77px] items-center justify-center text-center">
        <p className="text-[13px] font-medium text-text-muted">
          {data.paymentMethods.join(' · ')}
        </p>
      </div>
    </div>
  )
}
