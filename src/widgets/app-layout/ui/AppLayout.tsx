import { Header } from '@widgets'
import { Outlet } from 'react-router-dom'

export default function AppLayout() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-2 mt-16">
        <Outlet />
      </main>
    </>
  )
}
