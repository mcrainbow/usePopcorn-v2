import { RouterProvider } from 'react-router-dom'
import { useInitializeAuth } from './entities/user/model/hooks/useInitializeAuth'
import { router } from './app/routes'
import { AppLoader } from './app/ui'
import { ThemeInitializer } from './entities/user/ui/ThemeInitializer'

export default function App() {
  const { isLoading, error } = useInitializeAuth()

  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <>
      <ThemeInitializer />
      <AppLoader isLoading={isLoading} />
      {!isLoading && <RouterProvider router={router} />}
    </>
  )
}
