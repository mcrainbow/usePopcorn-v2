import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export function ProtectedRouteFromGuest({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isInitializing } = useSelector(
    (state: RootState) => state.user
  )

  // Ждём завершения инициализации перед проверкой
  if (isInitializing) {
    return null // или можно показать loader
  }

  if (!isAuthenticated) {
    return <Navigate to="/log-in" replace />
  }

  return <>{children}</>
}
