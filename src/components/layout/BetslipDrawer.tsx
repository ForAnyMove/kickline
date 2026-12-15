import { X } from 'lucide-react'
import { BetSlip } from '@/components/home/BetSlip'
import { useBetslipStore } from '@/store/betslipStore'

export function BetslipDrawer() {
  const isDrawerOpen = useBetslipStore((state) => state.isDrawerOpen)
  const activeTab = useBetslipStore((state) => state.activeTab)
  const closeDrawer = useBetslipStore((state) => state.closeDrawer)

  if (!isDrawerOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]"
      onClick={closeDrawer}
    >
      <div
        className="relative h-full w-full max-w-[380px] overflow-y-auto bg-surface-page p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-bold text-text-primary">
            {activeTab === 'my-bets' ? 'My Bets' : 'Your Betslip'}
          </span>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close betslip"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-text-body shadow-2xs transition hover:text-text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <BetSlip />
      </div>
    </div>
  )
}
