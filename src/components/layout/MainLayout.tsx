import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { BetslipDrawer } from './BetslipDrawer'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileBottomNav } from './MobileBottomNav'

export function MainLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
      <div className="flex min-h-screen flex-col bg-surface-page pb-[49px] md:pb-0">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <MobileBottomNav />
        <BetslipDrawer />
      </div>
      )
}
