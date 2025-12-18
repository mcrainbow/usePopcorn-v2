// Получить текущую системную тему
function getSystemTheme(): 'light' | 'dark' | null {
  // Проверяем, поддерживается ли API
  if (!window.matchMedia) {
    console.warn('matchMedia не поддерживается браузером')
    return null
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export default getSystemTheme
