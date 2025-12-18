import { RouterProvider } from 'react-router-dom'
import { useInitializeAuth } from './entities/user/model/hooks/useInitializeAuth'
import { router } from './app/routes'

export default function App() {
  const { isLoading, error } = useInitializeAuth()
  if (isLoading) {
    return <div>Loading...</div>
  }
  if (error) {
    return <div>Error: {error.message}</div>
  }
  return <RouterProvider router={router} />
}
