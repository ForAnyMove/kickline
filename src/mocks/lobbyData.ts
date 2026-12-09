import { ASSETS } from '@/assets/images'
import { MOCK_HOME_DATA } from '@/mocks/homeData'
import type { LobbyGameCard, LobbyPageData } from '@/types/lobby'

const GAME_IMAGES = import.meta.glob<string>('../../docs/games/*.avif', {
  eager: true,
  import: 'default',
})

function getGameImage(filePrefix: string, index: number): string | undefined {
  const n = index + 1
  const exactKey =
    filePrefix === 'jackpot-game'
      ? `../../docs/games/jackpot-game-20 (${n}).avif`
      : `../../docs/games/${filePrefix}-${n}.avif`
  return GAME_IMAGES[exactKey]
}

const SAMPLE_GAMES: Omit<LobbyGameCard, 'imageUrl'>[] = [
  {
    id: 'g-anubis',
    title: 'Hand of Anubis',
    provider: 'Hacksaw',
    gradient: 'from-emerald-950 via-emerald-800 to-emerald-950',
  },
  {
    id: 'g-skyward',
    title: 'Skyward',
    provider: 'BetGames',
    gradient: 'from-blue-900 via-blue-500 to-text-primary',
  },
  {
    id: 'g-mines',
    title: 'MINES',
    provider: 'Spribe',
    gradient: 'from-sky-600 via-sky-500 to-sky-700',
  },
  {
    id: 'g-clover',
    title: 'CLOVER SMASH!',
    provider: 'Kickline',
    gradient: 'from-red-900 via-status-danger to-red-950',
  },
  {
    id: 'g-gates',
    title: 'Gates of Olympus',
    provider: 'Pragmatic',
    gradient: 'from-purple-900 via-purple-600 to-purple-950',
  },
  {
    id: 'g-aviator',
    title: 'Aviator',
    provider: 'Spribe',
    gradient: 'from-rose-900 via-rose-600 to-rose-950',
  },
  {
    id: 'g-bonanza',
    title: 'Sweet Bonanza',
    provider: 'Pragmatic',
    gradient: 'from-pink-900 via-pink-600 to-rose-950',
  },
  {
    id: 'g-bass',
    title: 'Big Bass Splash',
    provider: 'Pragmatic',
    gradient: 'from-cyan-900 via-cyan-600 to-blue-950',
  },
  {
    id: 'g-book',
    title: 'Book of Dead',
    provider: "Play'n GO",
    gradient: 'from-amber-900 via-amber-600 to-stone-950',
  },
  {
    id: 'g-sugar',
    title: 'Sugar Rush',
    provider: 'Pragmatic',
    gradient: 'from-fuchsia-900 via-fuchsia-600 to-purple-950',
  },
]

function makeGames(
  prefix: string,
  imagePrefix: string,
  markNew = false
): LobbyGameCard[] {
  return SAMPLE_GAMES.map((g, idx) => ({
    ...g,
    id: `${prefix}-${g.id}-${idx}`,
    imageUrl: getGameImage(imagePrefix, idx),
    isNew: markNew,
  }))
}

const WINNERS = [
  { id: 'w1', userMask: '2***9', amount: '₦840,000', accentColor: 'bg-blue-700' },
  { id: 'w2', userMask: '2***5', amount: '₦652,500', accentColor: 'bg-red-900' },
  { id: 'w3', userMask: '3***9', amount: '₦1.6M', accentColor: 'bg-violet-900' },
  { id: 'w4', userMask: '2***9', amount: '₦2.1M', accentColor: 'bg-blue-900' },
  { id: 'w5', userMask: '2***9', amount: '₦1.8M', accentColor: 'bg-amber-800' },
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
      games: makeGames('casino-slot', 'slot-game'),
      icon: 'nav-slots',
    },
    {
      id: 'new',
      title: 'New',
      headerTitle: 'New Games',
      countLabel: '100+ games',
      imageUrl: ASSETS.games.newGames,
      games: makeGames('casino-new', 'new-game', true),
      icon: 'section-spark',
    },
    {
      id: 'crash',
      title: 'Crash',
      headerTitle: 'Crash Games',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.crash,
      games: makeGames('casino-crash', 'crash-game'),
      icon: 'nav-crash',
    },
    {
      id: 'jackpots',
      title: 'Jackpots',
      headerTitle: 'Jackpots',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.jackpots,
      games: makeGames('casino-jackpots', 'jackpot-game'),
      icon: 'section-jackpots',
    },
    {
      id: 'exclusives',
      title: 'Exclusives',
      headerTitle: 'Exclusives',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.exclusives,
      games: makeGames('casino-exclusives', 'exclusive-game'),
      icon: 'section-exclusives',
    },
    {
      id: 'drops-wins',
      title: 'Drops & wins',
      headerTitle: 'Drops & wins',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.dropsWins,
      games: makeGames('casino-drops', 'drop-game'),
      icon: 'section-drop',
    },
    {
      id: 'live-casino',
      title: 'Live casino',
      headerTitle: 'Live casino',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.liveCasino,
      games: makeGames('casino-live', 'live-game'),
      icon: 'nav-live-casino',
    },
    {
      id: 'tables',
      title: 'Tables',
      headerTitle: 'Tables',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.tables,
      games: makeGames('casino-tables', 'table-game'),
      icon: 'nav-casino',
    },
    {
      id: 'instant-games',
      title: 'Instant games',
      headerTitle: 'Instant Games',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.instant,
      games: makeGames('casino-instant', 'instant-game'),
      icon: 'nav-quick-games',
    },
    {
      id: 'lite-games',
      title: 'Lite games',
      headerTitle: 'Lite Games',
      countLabel: '1,800+ games',
      imageUrl: ASSETS.games.lite,
      games: makeGames('casino-lite', 'lite-game'),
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
      games: makeGames('virt-popular', 'slot-game'),
      icon: 'section-popular',
    },
    {
      id: 'basketball',
      title: 'Basketball',
      headerTitle: 'Basketball',
      countLabel: '40+ leagues',
      imageUrl: ASSETS.virtuals.basketball,
      games: makeGames('virt-basketball', 'new-game', true),
      icon: 'sport-basketball',
    },
    {
      id: 'golf',
      title: 'Golf',
      headerTitle: 'Golf',
      countLabel: '25+ tours',
      imageUrl: ASSETS.virtuals.golf,
      games: makeGames('virt-golf', 'crash-game'),
      icon: 'sport-golf',
    },
    {
      id: 'instant-virtuals',
      title: 'Instant Virtuals',
      headerTitle: 'Instant Virtuals',
      countLabel: '80+ games',
      imageUrl: ASSETS.virtuals.instantVirtuals,
      games: makeGames('virt-instant', 'jackpot-game'),
      icon: 'nav-quick-games',
    },
    {
      id: 'motor-racing',
      title: 'Motor Racing',
      headerTitle: 'Motor Racing',
      countLabel: '30+ tracks',
      imageUrl: ASSETS.virtuals.motorRacing,
      games: makeGames('virt-motor', 'exclusive-game'),
      icon: 'sport-motor-racing',
    },
    {
      id: 'racing',
      title: 'Racing',
      headerTitle: 'Racing',
      countLabel: '50+ races',
      imageUrl: ASSETS.virtuals.racing,
      games: makeGames('virt-racing', 'drop-game'),
      icon: 'sport-racing',
    },
    {
      id: 'scheduled',
      title: 'Scheduled',
      headerTitle: 'Scheduled',
      countLabel: '24/7 events',
      imageUrl: ASSETS.virtuals.sheduling,
      games: makeGames('virt-scheduled', 'live-game'),
      icon: 'scheduled',
    },
    {
      id: 'soccer',
      title: 'Soccer',
      headerTitle: 'Soccer',
      countLabel: '100+ leagues',
      imageUrl: ASSETS.virtuals.soccer,
      games: makeGames('virt-soccer', 'table-game'),
      icon: 'nav-sport',
    },
    {
      id: 'tennis',
      title: 'Tennis',
      headerTitle: 'Tennis',
      countLabel: '35+ courts',
      imageUrl: ASSETS.virtuals.tennis,
      games: makeGames('virt-tennis', 'instant-game'),
      icon: 'sport-tennis',
    },
    {
      id: 'virtual-lite',
      title: 'Virtual-lite',
      headerTitle: 'Virtual-lite',
      countLabel: '60+ games',
      imageUrl: ASSETS.virtuals.lite,
      games: makeGames('virt-lite', 'lite-game'),
      icon: 'section-lite',
    },
  ],
  seoTitle: 'Play virtual sports in Nigeria with Kickline',
  seoSummary:
    'Experience non-stop virtual football, basketball, racing, tennis and golf every few minutes with instant settlements. Play responsibly: set deposit limits, take breaks, and use self-exclusion if entertainment stops being fun for you.',
  seoMoreText:
    'Virtual sports on Kickline run 24/7 with realistic 3D simulations and fast payouts directly to your wallet.',
}
