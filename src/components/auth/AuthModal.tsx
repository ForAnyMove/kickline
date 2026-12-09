import { X } from 'lucide-react'
import { type FormEvent, useEffect, useState } from 'react'
import { useAuthStore } from '@/store/authStore'

interface AuthModalProps {
  isOpen: boolean
  initialMode: 'login' | 'register'
  onClose: () => void
}

export function AuthModal({ isOpen, initialMode, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const { login, register, isLoading, error, clearError } = useAuthStore()

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode)
      clearError()
    }
  }, [isOpen, initialMode, clearError])

  if (!isOpen) return null

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      if (mode === 'login') {
        await login(email.trim(), password)
      } else {
        await register(email.trim(), password)
      }
      setEmail('')
      setPassword('')
      onClose()
    } catch {
      // error is handled in store
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-navy-600 bg-navy-900 p-6 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">
            {mode === 'login' ? 'Log in to Kickline' : 'Create an account'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md p-1 text-text-secondary transition hover:bg-white/10 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-10 w-full rounded-lg border border-navy-600 bg-navy-950 px-3 text-sm text-white placeholder:text-text-secondary/50 focus:border-brand-yellow focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">
              Password (min 6 characters)
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-10 w-full rounded-lg border border-navy-600 bg-navy-950 px-3 text-sm text-white placeholder:text-text-secondary/50 focus:border-brand-yellow focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="h-10 w-full cursor-pointer rounded-lg bg-brand-yellow text-sm font-semibold text-text-primary transition hover:bg-brand-yellow-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading
              ? 'Please wait...'
              : mode === 'login'
                ? 'Log in'
                : 'Register'}
          </button>
        </form>

        <div className="mt-4 text-center text-xs text-text-secondary">
          {mode === 'login' ? (
            <>
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('register')
                  clearError()
                }}
                className="cursor-pointer font-semibold text-brand-yellow hover:underline"
              >
                Register
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('login')
                  clearError()
                }}
                className="cursor-pointer font-semibold text-brand-yellow hover:underline"
              >
                Log in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
