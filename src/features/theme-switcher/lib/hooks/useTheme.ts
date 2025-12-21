import { useState, useEffect, useLayoutEffect, useMemo } from 'react'
import type { Theme } from '../types'
import { getInitialTheme } from '../themeUtils'
import { setItem } from '@shared/lib'
import { THEME_STORAGE_KEY } from '../../constants/constants'

export function useTheme() {
  const initialTheme = useMemo(() => getInitialTheme(), [])
  const [theme, setTheme] = useState<Theme>(initialTheme)

  // Используем useLayoutEffect для синхронного применения темы до рендера
  // Это предотвращает скачок цветов, если inline script не сработал
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', initialTheme === 'dark')
  }, [initialTheme])

  // Обновляем тему при изменении
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    setItem<Theme>(THEME_STORAGE_KEY, theme)
  }, [theme])

  return { theme, setTheme }
}
