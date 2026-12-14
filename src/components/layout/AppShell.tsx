import { Suspense, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { PageSkeleton } from '@/components/ui/Skeleton'
import { useScrollToTop } from '@/hooks/useScrollToTop'
import { Header } from './Header'
import { MobileSidebar } from './MobileSidebar'
import { Sidebar } from './Sidebar'

export function AppShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  useScrollToTop()

  return (
    <div className="min-h-svh lg:pr-[292px]">
      <a
        href="#main-content"
        className="sr-only fixed right-4 top-4 z-[150] rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white focus:not-sr-only"
      >
        رد شدن به محتوای اصلی
      </a>

      <Sidebar />
      <MobileSidebar open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <Header onOpenMenu={() => setMobileMenuOpen(true)} />

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-6 sm:px-6 sm:pt-7 lg:px-8 lg:pb-12"
      >
        <Suspense fallback={<PageSkeleton />}>
          <div key={location.pathname} className="page-enter">
            <Outlet />
          </div>
        </Suspense>
      </main>
    </div>
  )
}
