import { ChevronDown, LogOut } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import type { IconName } from '@/assets/icons'
import { AuthModal } from '@/components/auth/AuthModal'
import { SvgIcon } from '@/components/ui/SvgIcon'
import { NAV_ITEMS } from '@/mocks/homeData'
import { useAuthStore } from '@/store/authStore'
import { useBetslipStore } from '@/store/betslipStore'

const UTILITY_NAV: {
  id: string
  label: string
  icon: IconName
  to: string
  targetId: string
}[] = [
  {
    id: 'codes',
    label: 'Codes',
    icon: 'nav-codes',
    to: '/sport#recommended',
    targetId: 'recommended',
  },
  {
    id: 'az-sports',
    label: 'A–Z Sports',
    icon: 'nav-az-sports',
    to: '/sport#categories',
    targetId: 'categories',
  },
  {
    id: 'search',
    label: 'Search',
    icon: 'nav-search',
    to: '/sport#search',
    targetId: 'search',
  },
]

const MOBILE_CORE_NAV_COUNT = 4 // Home, Sport, Live, Casino
const TABLET_MD_NAV_COUNT = 7 // Home, Sport, Live, Casino + 3 extra on 768-1023px
const TABLET_LG_NAV_COUNT = 9 // Home, Sport, Live, Casino + 5 extra on 1024-1279px

export function Header() {
  const picksCount = useBetslipStore((state) => state.picks.length)
  const openDrawer = useBetslipStore((state) => state.openDrawer)
  const {
    user,
    accessToken,
    logout,
    fetchMe,
    authModalOpen,
    authModalMode,
    openAuthModal,
    closeAuthModal,
  } = useAuthStore()
  const navigate = useNavigate()
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false)

  useEffect(() => {
    if (accessToken) {
      void fetchMe()
    }
  }, [accessToken, fetchMe])

  const mobileCoreNavItems = NAV_ITEMS.slice(0, MOBILE_CORE_NAV_COUNT)
  const mobileOverflowNavItems = NAV_ITEMS.slice(MOBILE_CORE_NAV_COUNT)
  const mobileBarUtilityItems = UTILITY_NAV.filter((u) => u.id !== 'az-sports')
  const mobileDropdownUtilityItems = UTILITY_NAV.filter(
    (u) => u.id === 'az-sports'
  )

  const tabletMdNavItems = NAV_ITEMS.slice(0, TABLET_MD_NAV_COUNT)
  const tabletLgExtraNavItems = NAV_ITEMS.slice(
    TABLET_MD_NAV_COUNT,
    TABLET_LG_NAV_COUNT
  )
  const tabletAlwaysOverflowItems = NAV_ITEMS.slice(TABLET_LG_NAV_COUNT)

  return (
    <header className="sticky top-0 z-40 w-full shadow-md">
      {/* Top Bar */}
      <div className="h-[58px] bg-navy-950">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4">
          <Link
            to="/"
            className="flex items-center text-[24px] font-extrabold tracking-tight select-none"
          >
            <span className="text-white">Kick</span>
            <span className="text-brand-yellow">line</span>
          </Link>

          <div className="flex items-center gap-2">
            {/* Betslip Pill */}
            <button
              type="button"
              onClick={() => openDrawer('slip')}
              className="flex h-9 cursor-pointer items-center gap-2 rounded-[6px] bg-white/15 px-3 text-[13px] font-medium text-white transition hover:bg-white/20"
            >
              <SvgIcon name="betslip" className="h-[18px] w-[18px] text-white" />
              <span className="hidden sm:inline">Betslip</span>
              <span className="inline-flex h-5 min-w-6 items-center justify-center rounded-full bg-brand-yellow px-1.5 text-[11px] font-bold text-text-primary">
                {picksCount}
              </span>
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-[6px] border border-navy-600 bg-navy-800/60 px-2.5 py-1.5 text-[12px] text-white sm:px-3">
                  <span className="hidden max-w-[140px] truncate text-text-secondary md:inline">
                    {user.email}
                  </span>
                  <span className="font-bold text-brand-yellow">
                    ₦{(user.balance ?? 0).toLocaleString('en-US')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  title="Log out"
                  className="flex h-9 cursor-pointer items-center gap-1.5 rounded-[6px] border border-navy-600 bg-navy-800/60 px-3 text-[13px] font-medium text-white transition hover:bg-navy-500"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Log out</span>
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="h-9 cursor-pointer rounded-[6px] border border-navy-600 bg-navy-800/60 px-4 text-[13px] font-medium text-white transition hover:bg-navy-500"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="h-9 cursor-pointer rounded-[6px] bg-brand-yellow px-4 text-[13px] font-semibold text-text-primary transition hover:bg-brand-yellow-hover"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={closeAuthModal}
      />

      {/* Category Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className="relative border-t border-white/10 bg-navy-800"
      >
        {/* Mobile Navigation (< 768px): Home, Sport, Live, Casino, Codes, Search + dropdown arrow */}
        <div className="flex h-[70px] w-full items-stretch md:hidden">
          <div className="grid flex-1 grid-cols-6">
            {mobileCoreNavItems.map((item) => {
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end={item.path === '/' || item.path === '/casino'}
                  onClick={() => setMobileMoreOpen(false)}
                  className={({ isActive }) =>
                    [
                      'flex h-full flex-col items-center justify-start gap-1 px-1 pt-2.5 text-center text-[10px] font-medium leading-[1.15] transition-colors',
                      isActive
                        ? 'bg-navy-750 text-white'
                        : 'text-border-strong hover:bg-white/5 hover:text-white',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={[
                          'flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors',
                          isActive
                            ? 'bg-brand-yellow text-navy-950'
                            : 'text-border-strong',
                        ].join(' ')}
                      >
                        <SvgIcon name={item.icon} className="h-5 w-5" />
                      </span>
                      <span className="truncate">{item.label}</span>
                    </>
                  )}
                </NavLink>
              )
            })}

            {mobileBarUtilityItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMoreOpen(false)
                  navigate(item.to, {
                    state: { scrollTo: item.targetId, ts: Date.now() },
                  })
                }}
                className="flex h-full cursor-pointer flex-col items-center justify-start gap-1 px-1 pt-2.5 text-center text-[10px] font-medium leading-[1.15] text-border-strong transition-colors hover:bg-white/5 hover:text-white"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-border-strong">
                  <SvgIcon name={item.icon} className="h-5 w-5" />
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Dropdown Arrow Button */}
          <button
            type="button"
            onClick={() => setMobileMoreOpen((prev) => !prev)}
            aria-expanded={mobileMoreOpen}
            aria-label="More navigation items"
            className={[
              'flex w-10 shrink-0 cursor-pointer items-center justify-center border-l border-white/10 text-border-strong transition-colors hover:bg-white/10 hover:text-white',
              mobileMoreOpen ? 'bg-navy-750 text-brand-yellow' : '',
            ].join(' ')}
          >
            <ChevronDown
              className={[
                'h-4 w-4 transition-transform duration-200',
                mobileMoreOpen ? 'rotate-180' : '',
              ].join(' ')}
            />
          </button>
        </div>

        {/* Mobile Styled Dropdown Menu */}
        {mobileMoreOpen && (
          <div className="absolute inset-x-0 top-full z-50 border-t border-white/10 bg-navy-850 p-3 shadow-xl md:hidden">
            <div className="grid grid-cols-3 gap-2">
              {mobileDropdownUtilityItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMobileMoreOpen(false)
                    navigate(item.to, {
                      state: { scrollTo: item.targetId, ts: Date.now() },
                    })
                  }}
                  className="flex cursor-pointer items-center gap-2 rounded-[8px] bg-white/5 px-2.5 py-2 text-left text-[11px] font-medium text-border-subtle transition-colors hover:bg-white/10 hover:text-white"
                >
                  <SvgIcon name={item.icon} className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              ))}

              {mobileOverflowNavItems.map((item) => {
                return (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    onClick={() => setMobileMoreOpen(false)}
                    className={({ isActive }) =>
                      [
                        'flex items-center gap-2 rounded-[8px] px-2.5 py-2 text-[11px] font-medium transition-colors',
                        isActive
                          ? 'bg-brand-yellow font-semibold text-text-primary'
                          : 'bg-white/5 text-border-subtle hover:bg-white/10 hover:text-white',
                      ].join(' ')
                    }
                  >
                    <SvgIcon name={item.icon} className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                )
              })}
            </div>
          </div>
        )}

        {/* Tablet Navigation (768px - 1279px): Home, Sport, Live, Casino + adaptive genres + Codes, A-Z Sports, Search */}
        <div className="mx-auto hidden h-[86px] max-w-[1200px] items-stretch px-3 md:flex xl:hidden">
          <div className="flex flex-1 items-stretch">
            {tabletMdNavItems.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/' || item.path === '/casino'}
                onClick={() => setMobileMoreOpen(false)}
                className={({ isActive }) =>
                  [
                    'flex h-full min-w-0 flex-1 flex-col items-center justify-start gap-1 px-1 pt-2.5 text-center text-[11px] font-medium leading-[1.15] transition-colors',
                    isActive
                      ? 'bg-navy-750 text-white'
                      : 'text-border-strong hover:bg-white/5 hover:text-white',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={[
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors',
                        isActive
                          ? 'bg-brand-yellow text-navy-950'
                          : 'bg-white/8 text-border-strong',
                      ].join(' ')}
                    >
                      <SvgIcon name={item.icon} className="h-5 w-5" />
                    </span>
                    <span className="line-clamp-2">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}

            {tabletLgExtraNavItems.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/' || item.path === '/casino'}
                onClick={() => setMobileMoreOpen(false)}
                className={({ isActive }) =>
                  [
                    'hidden h-full min-w-0 flex-1 flex-col items-center justify-start gap-1 px-1 pt-2.5 text-center text-[11px] font-medium leading-[1.15] transition-colors lg:flex',
                    isActive
                      ? 'bg-navy-750 text-white'
                      : 'text-border-strong hover:bg-white/5 hover:text-white',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={[
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors',
                        isActive
                          ? 'bg-brand-yellow text-navy-950'
                          : 'bg-white/8 text-border-strong',
                      ].join(' ')}
                    >
                      <SvgIcon name={item.icon} className="h-5 w-5" />
                    </span>
                    <span className="line-clamp-2">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Always-visible Utility Items on Tablet: Codes, A-Z Sports, Search */}
          <div className="flex h-full shrink-0 items-stretch pl-1">
            <div className="mx-1 h-9 w-px self-center bg-white/15" />
            {UTILITY_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMoreOpen(false)
                  navigate(item.to, {
                    state: { scrollTo: item.targetId, ts: Date.now() },
                  })
                }}
                className="flex h-full w-[66px] shrink-0 cursor-pointer flex-col items-center justify-start gap-1 px-1 pt-2.5 text-center text-[11px] font-medium leading-[1.15] text-border-strong transition-colors hover:bg-white/5 hover:text-white"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/8 text-border-strong">
                  <SvgIcon name={item.icon} className="h-5 w-5" />
                </span>
                <span className="line-clamp-2">{item.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileMoreOpen((prev) => !prev)}
            aria-expanded={mobileMoreOpen}
            aria-label="More navigation items"
            className={[
              'flex w-10 shrink-0 cursor-pointer items-center justify-center border-l border-white/10 text-border-strong transition-colors hover:bg-white/10 hover:text-white',
              mobileMoreOpen ? 'bg-navy-750 text-brand-yellow' : '',
            ].join(' ')}
          >
            <ChevronDown
              className={[
                'h-4 w-4 transition-transform duration-200',
                mobileMoreOpen ? 'rotate-180' : '',
              ].join(' ')}
            />
          </button>
        </div>

        {/* Tablet Dropdown Menu */}
        {mobileMoreOpen && (
          <div className="absolute inset-x-0 top-full z-50 hidden border-t border-white/10 bg-navy-850 p-4 shadow-xl md:block xl:hidden">
            <div className="mx-auto grid max-w-[1200px] grid-cols-3 gap-2.5 lg:grid-cols-6">
              {tabletLgExtraNavItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={() => setMobileMoreOpen(false)}
                  className={({ isActive }) =>
                    [
                      'flex items-center gap-2 rounded-[8px] px-3 py-2.5 text-xs font-medium transition-colors lg:hidden',
                      isActive
                        ? 'bg-brand-yellow font-semibold text-text-primary'
                        : 'bg-white/5 text-border-subtle hover:bg-white/10 hover:text-white',
                    ].join(' ')
                  }
                >
                  <SvgIcon name={item.icon} className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </NavLink>
              ))}

              {tabletAlwaysOverflowItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={() => setMobileMoreOpen(false)}
                  className={({ isActive }) =>
                    [
                      'flex items-center gap-2 rounded-[8px] px-3 py-2.5 text-xs font-medium transition-colors',
                      isActive
                        ? 'bg-brand-yellow font-semibold text-text-primary'
                        : 'bg-white/5 text-border-subtle hover:bg-white/10 hover:text-white',
                    ].join(' ')
                  }
                >
                  <SvgIcon name={item.icon} className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        )}

        {/* Desktop Navigation (>= 1280px) */}
        <div className="mx-auto hidden h-[103px] max-w-[1200px] items-center justify-between px-3 xl:flex">
          <div className="flex h-full flex-1 items-center">
            {NAV_ITEMS.map((item) => {
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end={item.path === '/' || item.path === '/casino'}
                  className={({ isActive }) =>
                    [
                      'flex h-full min-w-0 flex-1 flex-col items-center justify-start gap-1 px-0.5 pt-3 pb-2.5 text-center text-[10.5px] font-medium leading-[1.15] transition-colors',
                      isActive
                        ? 'bg-navy-750 text-white'
                        : 'text-border-strong hover:bg-white/5 hover:text-white',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={[
                          'mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors',
                          isActive
                            ? 'bg-brand-yellow text-navy-950'
                            : 'bg-white/8 text-border-strong',
                        ].join(' ')}
                      >
                        <SvgIcon name={item.icon} className="h-5 w-5" />
                      </span>
                      <span className="line-clamp-2">{item.label}</span>
                    </>
                  )}
                </NavLink>
              )
            })}
          </div>

          {/* Right Utility Items: Codes, A-Z Sports, Search */}
          <div className="flex h-full shrink-0 items-center pl-1.5">
            <div className="mr-1.5 h-9 w-px bg-white/15" />
            {UTILITY_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  navigate(item.to, {
                    state: { scrollTo: item.targetId, ts: Date.now() },
                  })
                }
                className="flex h-full w-[62px] shrink-0 cursor-pointer flex-col items-center justify-start gap-1 px-0.5 pt-3 pb-2.5 text-center text-[10.5px] font-medium leading-[1.15] text-border-strong transition-colors hover:bg-white/5 hover:text-white"
              >
                <span className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/8 text-border-strong">
                  <SvgIcon name={item.icon} className="h-5 w-5" />
                </span>
                <span className="line-clamp-2">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}
