import { HeaderSecondary } from '@widgets'
import { Outlet } from 'react-router-dom'

export function AppLayoutSecondary() {
  return (
    <div className="bg-hero h-screen">
      <HeaderSecondary />
      <main className="container mx-auto px-4 py-2 mt-10">
        <Outlet />
      </main>
    </div>
  )
}
