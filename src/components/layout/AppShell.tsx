import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { FloatingNav } from './FloatingNav'
import { isSignedIn } from '@/lib/account'

export function AppShell() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  // Signed out (or first launch) opens on the splash
  if (pathname === '/' && !isSignedIn()) return <Navigate to="/welcome" replace />

  return (
    <div className="app-shell min-h-dvh bg-paper">
      <main key={pathname} className="pb-safe-nav animate-rise lg:pb-16 lg:pl-[120px]">
        <Outlet />
      </main>
      <FloatingNav />
    </div>
  )
}
