import { RouterProvider } from 'react-router-dom'
import { useInitializeAuth } from './entities/user/model/hooks/useInitializeAuth'
import { router } from './app/routes'
import { AppLoader } from './app/ui'

export default function App() {
  const { isLoading, error } = useInitializeAuth()

  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <>
      <AppLoader isLoading={isLoading} />
      {!isLoading && <RouterProvider router={router} />}
    </>
  )
}
