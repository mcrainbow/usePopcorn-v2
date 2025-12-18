import { useState, useEffect } from 'react'
import type { Theme } from '../types'
import { getInitialTheme } from '../themeUtils'
import { setItem } from '@shared/lib'
import { THEME_STORAGE_KEY } from '../../constants/constants'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme())

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    setItem<Theme>(THEME_STORAGE_KEY, theme)
  }, [theme])

  return { theme, setTheme }
}
