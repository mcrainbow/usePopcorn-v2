import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'

interface ProtectedRouteFromUserProps {
  children: React.ReactNode
}

export function ProtectedRouteFromUser({
  children,
}: ProtectedRouteFromUserProps) {
  const { isAuthenticated, isInitializing } = useSelector(
    (state: RootState) => state.user
  )

  // Ждём завершения инициализации перед проверкой
  if (isInitializing) {
    return null // или можно показать loader
  }

  // Если пользователь авторизован, перенаправляем на главную
  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}
