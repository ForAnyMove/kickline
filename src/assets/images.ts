import heroWelcome from './images/hero-welcome.png'
import heroPremierLeague from './images/hero-premier-league.png'
import heroAviator from './images/hero-aviator.png'
import heroSlots from './images/hero-slots.png'

import gameSlots from './images/game-slots.png'
import gameCrash from './images/game-crash.png'
import gameJackpots from './images/game-jackpots.png'
import gameDropsWins from './images/game-drops-wins.png'
import gameLiveCasino from './images/game-live-casino.png'
import gameLite from './images/game-lite.png'
import gameTables from './images/game-tables.png'
import gameInstant from './images/game-instant.png'
import gameNew from './images/new-games.png'
import exclusives from './images/exclusives.png'

import virtualPopular from './images/virtual-popular.png'
import virtualBasketball from './images/virtual-basketball.png'
import virtualGolf from './images/virtual-golf.png'
import instantVirtuals from './images/instant-virtuals.png'
import virtualMotorRacing from './images/motor-racing.png'
import virtualRacing from './images/racing.png'
import virtualSheduling from './images/virtual-sheduling.png'
import virtualSoccer from './images/soccer.png'
import virtualTennis from './images/tennis.png'
import virtualLite from './images/virtual-lite.png'

import promoWelcome from './images/promo-welcome.png'
import promoAccumulator from './images/promo-accumulator.png'
import promoCashback from './images/promo-cashback.png'

import appBannerBg from './images/app-banner.png'
import streamTable from './images/stream-table.png'

import promoSport1 from './images/promo-sport-1.png'
import promoSport2 from './images/promo-sport-2.png'
import promoSport3 from './images/promo-sport-3.png'
import promoSport4 from './images/promo-sport-4.png'
import promoSport5 from './images/promo-sport-5.png'
import promoSport6 from './images/promo-sport-6.png'

import promoCasino1 from './images/promo-casino-1.png'
import promoCasino2 from './images/promo-casino-2.png'
import promoCasino3 from './images/promo-casino-3.png'
import promoCasino4 from './images/promo-casino-4.png'
import promoCasino5 from './images/promo-casino-5.png'
import promoCasino6 from './images/promo-casino-6.png'

/**
 * Centralized image asset registry.
 * Replace the placeholder PNG files in `src/assets/images/` with exported Figma assets
 * keeping the exact same filenames, or update the imports here.
 */
export const ASSETS = {
  hero: {
    welcome: heroWelcome,
    premierLeague: heroPremierLeague,
    aviator: heroAviator,
    slots: heroSlots,
  },
  games: {
    slots: gameSlots,
    crash: gameCrash,
    jackpots: gameJackpots,
    dropsWins: gameDropsWins,
    liveCasino: gameLiveCasino,
    lite: gameLite,
    tables: gameTables,
    instant: gameInstant,
    newGames: gameNew,
    exclusives: exclusives,
  },
  virtuals: {
    popular: virtualPopular,
    basketball: virtualBasketball,
    golf: virtualGolf,
    instantVirtuals: instantVirtuals,
    motorRacing: virtualMotorRacing,
    racing: virtualRacing,
    sheduling: virtualSheduling,
    soccer: virtualSoccer,
    tennis: virtualTennis,
    lite: virtualLite,
  },
  promos: {
    welcome: promoWelcome,
    accumulator: promoAccumulator,
    cashback: promoCashback,
    sport1: promoSport1,
    sport2: promoSport2,
    sport3: promoSport3,
    sport4: promoSport4,
    sport5: promoSport5,
    sport6: promoSport6,
    casino1: promoCasino1,
    casino2: promoCasino2,
    casino3: promoCasino3,
    casino4: promoCasino4,
    casino5: promoCasino5,
    casino6: promoCasino6,
  },
  appBanner: appBannerBg,
  streamTable,
} as const

const GAME_IMAGE_GLOB = import.meta.glob(
  '../../docs/games/*.{avif,webp,png,jpg,jpeg}',
  {
    eager: true,
    import: 'default',
  }
) as Record<string, string>

const GAME_IMAGES_BY_KEY: Record<string, string> = Object.fromEntries(
  Object.entries(GAME_IMAGE_GLOB).map(([path, url]) => {
    const filename =
      path
        .split('/')
        .pop()
        ?.replace(/\.(avif|webp|png|jpe?g)$/i, '') ?? path
    return [filename, url]
  })
)

export function resolveImageUrl(key?: string | null): string | undefined {
  if (!key) return undefined
  if (
    key.startsWith('http://') ||
    key.startsWith('https://') ||
    key.startsWith('/') ||
    key.startsWith('data:')
  ) {
    return key
  }

  if (key in GAME_IMAGES_BY_KEY) {
    return GAME_IMAGES_BY_KEY[key]
  }

  const normalizedGameKey = key.replace(/:/g, '-')
  if (normalizedGameKey in GAME_IMAGES_BY_KEY) {
    return GAME_IMAGES_BY_KEY[normalizedGameKey]
  }

  const jackpotMatch = normalizedGameKey.match(/^jackpot-game-(\d+)$/)
  if (jackpotMatch) {
    const mapped = `jackpot-game-20 (${jackpotMatch[1]})`
    if (mapped in GAME_IMAGES_BY_KEY) {
      return GAME_IMAGES_BY_KEY[mapped]
    }
  }

  const instantVirtualsMatch = normalizedGameKey.match(
    /^instant-virtuals?(?:-game)?-(\d+)$/
  )
  if (instantVirtualsMatch) {
    const mapped = `instant-game-${instantVirtualsMatch[1]}`
    if (mapped in GAME_IMAGES_BY_KEY) {
      return GAME_IMAGES_BY_KEY[mapped]
    }
  }

  const parts = key.split('.')
  let current: unknown = ASSETS
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part]
    } else {
      current = undefined
      break
    }
  }

  return typeof current === 'string' ? current : undefined
}
