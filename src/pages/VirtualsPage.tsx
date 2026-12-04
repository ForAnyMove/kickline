import { useQuery } from '@tanstack/react-query'
import { GameLobbyView } from '@/components/lobby/GameLobbyView'
import { lobbyService } from '@/services/lobbyService'

export function VirtualsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['virtuals-data'],
    queryFn: () => lobbyService.getVirtualsData(),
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
          Failed to load virtuals data.
        </p>
      </div>
    )
  }

  return <GameLobbyView data={data} basePath="/virtuals" backLabel="All Virtuals" />
}
