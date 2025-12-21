/**
 * Синхронно применяет тему к документу
 * Используется для предотвращения скачка цветов при загрузке
 * Должна быть вызвана до рендера React
 */
export function applyTheme(): void {
  const THEME_STORAGE_KEY = 'app-theme'

  // Функция для чтения из localStorage с учетом JSON
  function getItem(key: string): 'light' | 'dark' | null {
    try {
      const item = localStorage.getItem(key)
      if (item === null) return null
      try {
        return JSON.parse(item) as 'light' | 'dark'
      } catch {
        return item as 'light' | 'dark'
      }
    } catch {
      return null
    }
  }

  // Получаем сохраненную тему
  const savedTheme = getItem(THEME_STORAGE_KEY)

  let theme: 'light' | 'dark' = 'light'

  if (savedTheme) {
    theme = savedTheme
  } else {
    // Проверяем системную тему
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      theme = 'dark'
    }
  }

  // Применяем тему
  if (theme === 'dark') {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}
