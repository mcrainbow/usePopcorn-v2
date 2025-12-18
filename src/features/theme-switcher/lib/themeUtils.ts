import { getItem, setItem } from '@shared/lib'
import { THEME_STORAGE_KEY } from '../constants/constants'
import type { Theme } from './types'
import getSystemTheme from './getSystemTheme'

// Проверяем сохраненную тему в localStorage
// Если есть, возвращаем ее
// Если нет, проверяем системную тему
// Если есть, сохраняем ее в localStorage и возвращаем
// Если нет, возвращаем светлую тему по умолчанию

export function getInitialTheme(): Theme {
  const savedTheme = getItem<Theme>(THEME_STORAGE_KEY)
  if (savedTheme) {
    return savedTheme
  }
  const systemTheme = getSystemTheme()
  if (systemTheme) {
    setItem<Theme>(THEME_STORAGE_KEY, systemTheme)
    return systemTheme
  }
  return 'light'
}
