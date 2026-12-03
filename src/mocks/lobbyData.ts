import { ASSETS } from '@/assets/images'
import { MOCK_HOME_DATA } from '@/mocks/homeData'
import type { LobbyGameCard, LobbyPageData } from '@/types/lobby'

const SAMPLE_GAMES: LobbyGameCard[] = [
  {
    id: 'g-anubis',
    title: 'Hand of Anubis',
    provider: 'Hacksaw',
    gradient: 'from-[#0F3D2E] via-[#1B5E20] to-[#0A291E]',
  },
  {
    id: 'g-skyward',
    title: 'Skyward',
    provider: 'BetGames',
    gradient: 'from-[#1E3A8A] via-[#3B82F6] to-[#0F172A]',
  },
  {
    id: 'g-mines',
    title: 'MINES',
    provider: 'Spribe',
    gradient: 'from-[#0284C7] via-[#0EA5E9] to-[#0369A1]',
  },
  {
    id: 'g-clover',
    title: 'CLOVER SMASH!',
    provider: 'Kickline',
    gradient: 'from-[#7F1D1D] via-[#DC2626] to-[#450A0A]',
  },
  {
    id: 'g-gates',
    title: 'Gates of Olympus',
    provider: 'Pragmatic',
    gradient: 'from-[#581C87] via-[#9333EA] to-[#3B0764]',
  },
  {
    id: 'g-aviator',
    title: 'Aviator',
    provider: 'Spribe',
    gradient: 'from-[#881337] via-[#E11D48] to-[#4C0519]',
  },
]

function makeGames(prefix: string, markNew = false): LobbyGameCard[] {
  return SAMPLE_GAMES.map((g, idx) => ({
    ...g,
    id: `${prefix}-${g.id}-${idx}`,
    isNew: markNew,
  }))
}

const WINNERS = [
  { id: 'w1', userMask: '2***9', amount: '₦840,000', accentColor: 'bg-[#1D4ED8]' },
  { id: 'w2', userMask: '2***5', amount: '₦652,500', accentColor: 'bg-[#7F1D1D]' },
  { id: 'w3', userMask: '3***9', amount: '₦1.6M', accentColor: 'bg-[#4C1D95]' },
  { id: 'w4', userMask: '2***9', amount: '₦2.1M', accentColor: 'bg-[#1E3A8A]' },
  { id: 'w5', userMask: '2***9', amount: '₦1.8M', accentColor: 'bg-[#92400E]' },
]

export const MOCK_CASINO_DATA: LobbyPageData = {
  heroOffers: MOCK_HOME_DATA.heroOffers,
  winners: WINNERS,
  sections: [
    {
      id: 'slot',
      title: 'Slot',
      headerTitle: 'Slot Games',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.slots,
      games: makeGames('casino-slot'),
      icon: 'nav-slots',
    },
    {
      id: 'new',
      title: 'New',
      headerTitle: 'New Games',
      countLabel: '100+ games',
      imageUrl: ASSETS.games.newGames,
      games: makeGames('casino-new', true),
      icon: 'section-spark',
    },
    {
      id: 'crash',
      title: 'Crash',
      headerTitle: 'Crash Games',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.crash,
      games: makeGames('casino-crash'),
      icon: 'nav-crash',
    },
    {
      id: 'jackpots',
      title: 'Jackpots',
      headerTitle: 'Jackpots',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.jackpots,
      games: makeGames('casino-jackpots'),
      icon: 'section-jackpots',
    },
    {
      id: 'exclusives',
      title: 'Exclusives',
      headerTitle: 'Exclusives',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.exclusives,
      games: makeGames('casino-exclusives'),
      icon: 'section-exclusives',
    },
    {
      id: 'drops-wins',
      title: 'Drops & wins',
      headerTitle: 'Drops & wins',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.dropsWins,
      games: makeGames('casino-drops'),
      icon: 'section-drop',
    },
    {
      id: 'live-casino',
      title: 'Live casino',
      headerTitle: 'Live casino',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.liveCasino,
      games: makeGames('casino-live'),
      icon: 'nav-live-casino',
    },
    {
      id: 'tables',
      title: 'Tables',
      headerTitle: 'Tables',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.tables,
      games: makeGames('casino-tables'),
      icon: 'nav-casino',
    },
    {
      id: 'instant-games',
      title: 'Instant games',
      headerTitle: 'Instant Games',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.instant,
      games: makeGames('casino-instant'),
      icon: 'nav-quick-games',
    },
    {
      id: 'lite-games',
      title: 'Lite games',
      headerTitle: 'Lite Games',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.lite,
      games: makeGames('casino-lite'),
      icon: 'section-lite',
    },
  ],
  seoTitle: 'Play online casino games in Nigeria with Kickline',
  seoSummary:
    'Kickline gives players access to slots, crash games, instant games, tables and live casino from one account, on mobile, tablet and desktop. Browse by category, search by game name and start with small stakes. Play responsibly: set deposit limits, take breaks, and use self-exclusion if entertainment stops being fun for you.',
  seoMoreText:
    'All casino games on Kickline are provided by certified studios with provably fair RNG mechanics. Instant deposits and fast withdrawals are supported via Bank Transfer, USSD, Debit Card, Opay and Paga.',
}

export const MOCK_VIRTUALS_DATA: LobbyPageData = {
  heroOffers: MOCK_HOME_DATA.heroOffers,
  winners: WINNERS,
  sections: [
    {
      id: 'popular',
      title: 'Popular',
      headerTitle: 'Popular',
      countLabel: '120+ events',
      imageUrl: ASSETS.virtuals.popular,
      games: makeGames('virt-popular'),
      icon: 'section-popular',
    },
    {
      id: 'basketball',
      title: 'Basketball',
      headerTitle: 'Basketball',
      countLabel: '40+ leagues',
      imageUrl: ASSETS.virtuals.basketball,
      games: makeGames('virt-basketball', true),
      icon: 'sport-basketball',
    },
    {
      id: 'golf',
      title: 'Golf',
      headerTitle: 'Golf',
      countLabel: '25+ tours',
      imageUrl: ASSETS.virtuals.golf,
      games: makeGames('virt-golf'),
      icon: 'sport-golf',
    },
    {
      id: 'instant-virtuals',
      title: 'Instant Virtuals',
      headerTitle: 'Instant Virtuals',
      countLabel: '80+ games',
      imageUrl: ASSETS.virtuals.instantVirtuals,
      games: makeGames('virt-instant'),
      icon: 'nav-quick-games',
    },
    {
      id: 'motor-racing',
      title: 'Motor Racing',
      headerTitle: 'Motor Racing',
      countLabel: '30+ tracks',
      imageUrl: ASSETS.virtuals.motorRacing,
      games: makeGames('virt-motor'),
      icon: 'sport-motor-racing',
    },
    {
      id: 'racing',
      title: 'Racing',
      headerTitle: 'Racing',
      countLabel: '50+ races',
      imageUrl: ASSETS.virtuals.racing,
      games: makeGames('virt-racing'),
      icon: 'sport-racing',
    },
    {
      id: 'scheduled',
      title: 'Scheduled',
      headerTitle: 'Scheduled',
      countLabel: '24/7 events',
      imageUrl: ASSETS.virtuals.sheduling,
      games: makeGames('virt-scheduled'),
      icon: 'scheduled',
    },
    {
      id: 'soccer',
      title: 'Soccer',
      headerTitle: 'Soccer',
      countLabel: '100+ leagues',
      imageUrl: ASSETS.virtuals.soccer,
      games: makeGames('virt-soccer'),
      icon: 'nav-sport',
    },
    {
      id: 'tennis',
      title: 'Tennis',
      headerTitle: 'Tennis',
      countLabel: '35+ courts',
      imageUrl: ASSETS.virtuals.tennis,
      games: makeGames('virt-tennis'),
      icon: 'sport-tennis',
    },
    {
      id: 'virtual-lite',
      title: 'Virtual-lite',
      headerTitle: 'Virtual-lite',
      countLabel: '60+ games',
      imageUrl: ASSETS.virtuals.lite,
      games: makeGames('virt-lite'),
      icon: 'section-lite',
    },
  ],
  seoTitle: 'Play virtual sports in Nigeria with Kickline',
  seoSummary:
    'Experience non-stop virtual football, basketball, racing, tennis and golf every few minutes with instant settlements. Play responsibly: set deposit limits, take breaks, and use self-exclusion if entertainment stops being fun for you.',
  seoMoreText:
    'Virtual sports on Kickline run 24/7 with realistic 3D simulations and fast payouts directly to your wallet.',
}
