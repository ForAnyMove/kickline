import betslip from './icons/betslip.svg'
import navAviator from './icons/nav-aviator.svg'
import navAzSports from './icons/nav-az-sports.svg'
import navCasino from './icons/nav-casino.svg'
import navCodes from './icons/nav-codes.svg'
import navCrash from './icons/nav-crash.svg'
import navEsports from './icons/nav-esports.svg'
import navHome from './icons/nav-home.svg'
import navLiveCasino from './icons/nav-live-casino.svg'
import navLive from './icons/nav-live.svg'
import navLuckyNumbers from './icons/nav-lucky-numbers.svg'
import navPromotions from './icons/nav-promotions.svg'
import navQuickGames from './icons/nav-quick-games.svg'
import navSearch from './icons/nav-search.svg'
import navSlots from './icons/nav-slots.svg'
import navSport from './icons/nav-sport.svg'
import navVirtuals from './icons/nav-virtuals.svg'
import quickLiveMatches from './icons/quick-live-matches.svg'
import quickRecommended from './icons/quick-recommended.svg'
import quickTopLeagues from './icons/quick-top-leagues.svg'
import quickWinners from './icons/quick-winners.svg'
import sportBaseball from './icons/sport-baseball.svg'
import sportBasketball from './icons/sport-basketball.svg'
import sportBoxing from './icons/sport-boxing.svg'
import sportCodes from './icons/sport-codes.svg'
import sportCricket from './icons/sport-cricket.svg'
import sportRugby from './icons/sport-rugby.svg'
import sportSoccer from './icons/sport-soccer.svg'
import sportStream from './icons/sport-stream.svg'
import sportSwipeBet from './icons/sport-swipe-bet.svg'
import sportTableTennis from './icons/sport-table-tennis.svg'
import sportTennis from './icons/sport-tennis.svg'
import sportUfcMma from './icons/sport-ufc-mma.svg'
import sectionSpark from './icons/section-spark.svg'
import sectionJackpots from './icons/section-jackpots.svg'
import sectionExclusives from './icons/section-exclusives.svg'
import sectionPopular from './icons/section-popular.svg'
import sectionDrop from './icons/section-drop.svg'
import sectionLite from './icons/section-lite.svg'
import sportGolf from './icons/sport-golf.svg'
import sportMotorRacing from './icons/sport-motor-racing.svg'
import sportRacing from './icons/sport-racing.svg'
import scheduled from './icons/scheduled.svg'
import promoAll from './icons/promo-all.svg'
import promoNew from './icons/promo-new.svg'
import promoSport from './icons/promo-sport.svg'
import promoCasino from './icons/promo-casino.svg'
import promoFeatures from './icons/promo-features.svg'

/**
 * Centralized SVG icon registry.
 * Replace the placeholder SVG files in `src/assets/icons/` with exported Figma SVGs
 * keeping the exact same filenames.
 */
export const ICONS = {
  betslip,
  'nav-home': navHome,
  'nav-sport': navSport,
  'nav-live': navLive,
  'nav-aviator': navAviator,
  'nav-casino': navCasino,
  'nav-crash': navCrash,
  'nav-quick-games': navQuickGames,
  'nav-live-casino': navLiveCasino,
  'nav-slots': navSlots,
  'nav-lucky-numbers': navLuckyNumbers,
  'nav-esports': navEsports,
  'nav-virtuals': navVirtuals,
  'nav-promotions': navPromotions,
  'nav-codes': navCodes,
  'nav-az-sports': navAzSports,
  'nav-search': navSearch,
  'quick-recommended': quickRecommended,
  'quick-top-leagues': quickTopLeagues,
  'quick-live-matches': quickLiveMatches,
  'quick-winners': quickWinners,
  'sport-soccer': sportSoccer,
  'sport-codes': sportCodes,
  'sport-tennis': sportTennis,
  'sport-swipe-bet': sportSwipeBet,
  'sport-cricket': sportCricket,
  'sport-basketball': sportBasketball,
  'sport-rugby': sportRugby,
  'sport-ufc-mma': sportUfcMma,
  'sport-table-tennis': sportTableTennis,
  'sport-boxing': sportBoxing,
  'sport-stream': sportStream,
  'sport-baseball': sportBaseball,
  'section-spark': sectionSpark,
  'section-jackpots': sectionJackpots,
  'section-exclusives': sectionExclusives,
  'section-popular': sectionPopular,
  'section-drop': sectionDrop,
  'section-lite': sectionLite,
  'sport-golf': sportGolf,
  'sport-motor-racing': sportMotorRacing,
  'sport-racing': sportRacing,
  scheduled,
  'promo-all': promoAll,
  'promo-new': promoNew,
  'promo-sport': promoSport,
  'promo-casino': promoCasino,
  'promo-features': promoFeatures,
} as const

export type IconName = keyof typeof ICONS
