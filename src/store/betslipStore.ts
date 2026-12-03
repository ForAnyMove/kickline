import { create } from 'zustand'
import type { BetPick } from '@/types/casino'

interface BetslipState {
  picks: BetPick[]
  stake: number
  isDrawerOpen: boolean
  togglePick: (pick: BetPick) => void
  addMultiplePicks: (newPicks: BetPick[]) => void
  removePick: (matchId: string) => void
  clearPicks: () => void
  setStake: (stake: number) => void
  openDrawer: () => void
  closeDrawer: () => void
  toggleDrawer: () => void
}

export const useBetslipStore = create<BetslipState>((set) => ({
  picks: [],
  stake: 1000,
  isDrawerOpen: false,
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
          picks: state.picks.map((p) =>
            p.matchId === pick.matchId ? pick : p
          ),
        }
      }
      return { picks: [...state.picks, pick] }
    }),
  addMultiplePicks: (newPicks) =>
    set((state) => {
      const map = new Map(state.picks.map((p) => [p.matchId, p]))
      for (const pick of newPicks) {
        map.set(pick.matchId, pick)
      }
      return { picks: Array.from(map.values()) }
    }),
  removePick: (matchId) =>
    set((state) => ({
      picks: state.picks.filter((p) => p.matchId !== matchId),
    })),
  clearPicks: () => set({ picks: [] }),
  setStake: (stake) =>
    set({ stake: Number.isFinite(stake) && stake >= 0 ? stake : 0 }),
  openDrawer: () => set({ isDrawerOpen: true }),
  closeDrawer: () => set({ isDrawerOpen: false }),
  toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),
}))
