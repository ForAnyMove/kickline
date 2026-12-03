import { Outlet } from 'react-router-dom'
import { BetslipDrawer } from './BetslipDrawer'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileBottomNav } from './MobileBottomNav'

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F1F4F9] pb-[52px] md:pb-0">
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
