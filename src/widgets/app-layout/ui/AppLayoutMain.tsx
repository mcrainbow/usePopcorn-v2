import { Header } from '@widgets'
import { Outlet } from 'react-router-dom'

export function AppLayoutMain() {
  return (
    <div className="h-screen">
      <Header />
      <main className="container mx-auto px-4 py-2 mt-10">
        <Outlet />
      </main>
    </div>
  )
}
