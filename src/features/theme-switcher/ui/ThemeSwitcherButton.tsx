import { Button } from '@shared/components'
import { SunIcon } from 'lucide-react'
import { MoonIcon } from 'lucide-react'
import { useTheme } from '..'

const ThemeSwitcherButton = () => {
  const { theme, setTheme } = useTheme()

  return (
    <Button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      {theme === 'light' ? (
        <SunIcon className="size-4" />
      ) : (
        <MoonIcon className="size-4" />
      )}
    </Button>
  )
}

export { ThemeSwitcherButton }
