import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { NAV_ITEMS } from '@/mocks/homeData'
import { CasinoPage } from '@/pages/CasinoPage'
import { GamePlayPage } from '@/pages/GamePlayPage'
import { HomePage } from '@/pages/HomePage'
import { LivePage } from '@/pages/LivePage'
import { PlaceholderPage } from '@/pages/PlaceholderPage'
import { PromotionsPage } from '@/pages/PromotionsPage'
import { SportPage } from '@/pages/SportPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
})

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/sport" element={<SportPage />} />
            <Route path="/live" element={<LivePage />} />
            <Route path="/casino" element={<CasinoPage />} />
            <Route path="/casino/:categoryId" element={<CasinoPage />} />
            {NAV_ITEMS.filter((item) => item.casinoCategoryId).map((item) => (
              <Route
                key={item.id}
                path={item.path}
                element={<CasinoPage categoryId={item.casinoCategoryId} />}
              />
            ))}
            <Route path="/games/:gameId" element={<GamePlayPage />} />
            <Route path="/promotions" element={<PromotionsPage />} />
            {NAV_ITEMS.filter(
              (item) =>
                !item.casinoCategoryId &&
                item.path !== '/' &&
                item.path !== '/sport' &&
                item.path !== '/live' &&
                item.path !== '/casino' &&
                item.path !== '/promotions'
            ).map((item) => (
              <Route
                key={item.id}
                path={item.path}
                element={<PlaceholderPage title={item.label} />}
              />
            ))}
            <Route
              path="*"
              element={<PlaceholderPage title="Page not found" />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
