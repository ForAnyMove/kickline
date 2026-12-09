import { ArrowLeft, Gamepad2 } from 'lucide-react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import type { LobbyGameCard } from '@/types/lobby'

export function GamePlayPage() {
  const { gameId } = useParams<{ gameId: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as { game?: LobbyGameCard } | null
  const game = state?.game

  const { user, openAuthModal } = useAuthStore()

  const title = game?.title ?? `Game ${gameId ?? ''}`
  const provider = game?.provider ?? 'Kickline Games'

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border-subtle bg-white px-3 py-1.5 text-sm font-medium text-text-primary transition hover:bg-surface-muted"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="overflow-hidden rounded-xl border border-border-subtle bg-navy-950 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-navy-900 px-5 py-3.5">
          <div>
            <h1 className="text-lg font-bold">{title}</h1>
            <p className="text-xs text-text-secondary">{provider}</p>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-brand-yellow">
            Demo / Preview
          </span>
        </div>

        <div className="flex min-h-[420px] flex-col items-center justify-center p-8 text-center">
          {game?.imageUrl ? (
            <img
              src={game.imageUrl}
              alt={title}
              className="mb-6 h-32 w-32 rounded-2xl object-cover shadow-lg ring-2 ring-white/15"
            />
          ) : (
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-navy-800 text-brand-yellow">
              <Gamepad2 className="h-12 w-12" />
            </div>
          )}

          {user ? (
            <>
              <span className="mb-2 rounded-full bg-brand-yellow/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-yellow">
                Coming soon
              </span>
              <h2 className="mb-2 text-2xl font-bold">
                {title} is coming soon
              </h2>
              <p className="max-w-md text-sm text-text-secondary">
                This game launcher is currently a placeholder. Real game
                integration will be available here soon.
              </p>
            </>
          ) : (
            <>
              <h2 className="mb-2 text-2xl font-bold">Log in to play</h2>
              <p className="mb-5 max-w-md text-sm text-text-secondary">
                Please sign in or create an account to launch {title}.
              </p>
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="cursor-pointer rounded-lg bg-brand-yellow px-6 py-2.5 text-sm font-semibold text-text-primary transition hover:bg-brand-yellow-hover"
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
