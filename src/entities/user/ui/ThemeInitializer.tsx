import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'

export function ThemeInitializer() {
  const theme = useSelector((state: RootState) => state.userSettings.theme)

  useEffect(() => {
    // Применяем тему к DOM при изменении
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return null
}

