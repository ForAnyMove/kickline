import { Menu } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { SvgIcon } from '@/components/ui/SvgIcon'
import { useBetslipStore } from '@/store/betslipStore'

export function MobileBottomNav() {
  const picksCount = useBetslipStore((state) => state.picks.length)
  const openDrawer = useBetslipStore((state) => state.openDrawer)

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 flex h-[49px] items-end justify-around border-t border-white/10 bg-navy-950 px-2 pb-1 md:hidden"
    >
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium leading-none ${isActive ? 'text-brand-yellow' : 'text-border-strong'
          }`
        }
      >
        <SvgIcon name="nav-home" className="h-[22px] w-[22px]" />
        <span>Home</span>
      </NavLink>

      <NavLink
        to="/sport"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium leading-none ${isActive ? 'text-brand-yellow' : 'text-border-strong'
          }`
        }
      >
        <SvgIcon name="nav-sport" className="h-[22px] w-[22px]" />
        <span>Sport</span>
      </NavLink>

      {/* Center Yellow My Bets / Betslip Button: rounded top only, flush bottom, protrudes above */}
      <button
        type="button"
        onClick={() => openDrawer(picksCount > 0 ? 'slip' : 'my-bets')}
        className="relative -mb-1.5 flex h-[55px] w-[96px] cursor-pointer flex-col items-center justify-end gap-1 rounded-t-[10px] rounded-b-none bg-brand-yellow pb-1.5 text-[11px] font-bold leading-none text-text-primary shadow-md"
      >
        <SvgIcon name="betslip" className="h-[22px] w-[22px]" />
        <span className='mb-1'>My Bets</span>
        {picksCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-status-live px-1 text-[9px] font-bold text-white">
            {picksCount}
          </span>
        )}
      </button>

      <NavLink
        to="/casino"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium leading-none ${isActive ? 'text-brand-yellow' : 'text-border-strong'
          }`
        }
      >
        <SvgIcon name="nav-casino" className="h-[22px] w-[22px]" />
        <span>Casino</span>
      </NavLink>

      <NavLink
        to="/promotions"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium leading-none ${isActive ? 'text-brand-yellow' : 'text-border-strong'
          }`
        }
      >
        <Menu className="h-[22px] w-[22px]" />
        <span>More</span>
      </NavLink >
    </nav >
  )
}
