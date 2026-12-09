import { create } from 'zustand'
import { apiRequest } from '@/services/apiClient'

export interface AuthUser {
  id: string
  email: string
  balance: number
}

interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: AuthUser
}

interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  refreshToken: string | null
  isLoading: boolean
  error: string | null
  authModalOpen: boolean
  authModalMode: 'login' | 'register'
  openAuthModal: (mode?: 'login' | 'register') => void
  closeAuthModal: () => void
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string) => Promise<void>
  logout: () => void
  fetchMe: () => Promise<void>
  setBalance: (balance: number) => void
  clearError: () => void
}

const STORAGE_KEY = 'kickline_auth'

function loadStoredAuth(): Pick<AuthState, 'user' | 'accessToken' | 'refreshToken'> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { user: null, accessToken: null, refreshToken: null }
    const parsed = JSON.parse(raw) as Partial<AuthResponse>
    return {
      user: parsed.user ?? null,
      accessToken: parsed.accessToken ?? null,
      refreshToken: parsed.refreshToken ?? null,
    }
  } catch {
    return { user: null, accessToken: null, refreshToken: null }
  }
}

function saveStoredAuth(data: {
  user: AuthUser | null
  accessToken: string | null
  refreshToken: string | null
}) {
  try {
    if (!data.accessToken) {
      localStorage.removeItem(STORAGE_KEY)
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    }
  } catch {
    // ignore storage errors
  }
}

const initial = loadStoredAuth()

export const useAuthStore = create<AuthState>((set, get) => ({
  user: initial.user,
  accessToken: initial.accessToken,
  refreshToken: initial.refreshToken,
  isLoading: false,
  error: null,
  authModalOpen: false,
  authModalMode: 'login',

  openAuthModal: (mode = 'login') =>
    set({ authModalOpen: true, authModalMode: mode, error: null }),

  closeAuthModal: () => set({ authModalOpen: false, error: null }),

  login: async (email, password) => {
    set({ isLoading: true, error: null })
    try {
      const data = await apiRequest<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      saveStoredAuth(data)
      set({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        isLoading: false,
      })
    } catch (err) {
      set({
        isLoading: false,
        error: err instanceof Error ? err.message : 'Login failed',
      })
      throw err
    }
  },

  register: async (email, password) => {
    set({ isLoading: true, error: null })
    try {
      const data = await apiRequest<AuthResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      saveStoredAuth(data)
      set({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        isLoading: false,
      })
    } catch (err) {
      set({
        isLoading: false,
        error: err instanceof Error ? err.message : 'Registration failed',
      })
      throw err
    }
  },

  logout: () => {
    saveStoredAuth({ user: null, accessToken: null, refreshToken: null })
    set({ user: null, accessToken: null, refreshToken: null, error: null })
  },

  fetchMe: async () => {
    const token = get().accessToken
    if (!token) return
    try {
      const user = await apiRequest<AuthUser>('/auth/me')
      const state = get()
      saveStoredAuth({
        user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      })
      set({ user })
    } catch {
      get().logout()
    }
  },

  setBalance: (balance) => {
    const state = get()
    if (!state.user) return
    const updatedUser = { ...state.user, balance }
    saveStoredAuth({
      user: updatedUser,
      accessToken: state.accessToken,
      refreshToken: state.refreshToken,
    })
    set({ user: updatedUser })
  },

  clearError: () => set({ error: null }),
}))
