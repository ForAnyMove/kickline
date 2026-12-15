import { create } from 'zustand'
import type { BetPick } from '@/types/casino'

export type BetslipTab = 'slip' | 'my-bets'

interface BetslipState {
  picks: BetPick[]
  stake: number
  isDrawerOpen: boolean
  activeTab: BetslipTab
  setActiveTab: (tab: BetslipTab) => void
  togglePick: (pick: BetPick) => void
  addMultiplePicks: (newPicks: BetPick[]) => void
  removePick: (matchId: string) => void
  clearPicks: () => void
  setStake: (stake: number) => void
  openDrawer: (tab?: BetslipTab) => void
  closeDrawer: () => void
  toggleDrawer: () => void
}

export const useBetslipStore = create<BetslipState>((set) => ({
  picks: [],
  stake: 1000,
  isDrawerOpen: false,
  activeTab: 'slip',
  setActiveTab: (tab) => set({ activeTab: tab }),
  togglePick: (pick) =>
    set((state) => {
      const existing = state.picks.find((p) => p.matchId === pick.matchId)
      if (existing && existing.outcome === pick.outcome) {
        return {
          picks: state.picks.filter((p) => p.matchId !== pick.matchId),
        }
      }
      if (existing) {
        return {
          activeTab: 'slip',
          picks: state.picks.map((p) =>
            p.matchId === pick.matchId ? pick : p
          ),
        }
      }
      return { activeTab: 'slip', picks: [...state.picks, pick] }
    }),
  addMultiplePicks: (newPicks) =>
    set((state) => {
      const map = new Map(state.picks.map((p) => [p.matchId, p]))
      for (const pick of newPicks) {
        map.set(pick.matchId, pick)
      }
      return { activeTab: 'slip', picks: Array.from(map.values()) }
    }),
  removePick: (matchId) =>
    set((state) => ({
      picks: state.picks.filter((p) => p.matchId !== matchId),
    })),
  clearPicks: () => set({ picks: [] }),
  setStake: (stake) =>
    set({ stake: Number.isFinite(stake) && stake >= 0 ? stake : 0 }),
  openDrawer: (tab) =>
    set((state) => ({
      isDrawerOpen: true,
      activeTab: tab ?? state.activeTab,
    })),
  closeDrawer: () => set({ isDrawerOpen: false }),
  toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),
}))
