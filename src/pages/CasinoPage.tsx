import { useQuery } from '@tanstack/react-query'
import { GameLobbyView } from '@/components/lobby/GameLobbyView'
import { CASINO_CATEGORY_PATH_BY_ID } from '@/mocks/homeData'
import { lobbyService } from '@/services/lobbyService'

interface CasinoPageProps {
  categoryId?: string
}

export function CasinoPage({ categoryId }: CasinoPageProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['casino-data'],
    queryFn: () => lobbyService.getCasinoData(),
  })

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1200px] space-y-4 px-4 py-6">
        <div className="h-[384px] animate-pulse rounded-[12px] bg-border-subtle" />
        <div className="h-[137px] animate-pulse rounded-[10px] bg-border-subtle" />
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-12 text-center">
        <p className="text-sm font-medium text-status-danger">
          Failed to load casino data.
        </p>
      </div>
    )
  }

  return (
    <GameLobbyView
      data={data}
      basePath="/casino"
      backLabel="All Casino"
      forcedCategoryId={categoryId}
      resolveCategoryPath={(id) =>
        CASINO_CATEGORY_PATH_BY_ID[id] ?? `/casino/${id}`
      }
    />
  )
}
