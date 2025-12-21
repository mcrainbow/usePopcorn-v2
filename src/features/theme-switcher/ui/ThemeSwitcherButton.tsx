import { Button } from '@shared/components'
import { SunIcon } from 'lucide-react'
import { MoonIcon } from 'lucide-react'
import { useTheme } from '..'
import { cn } from '@shared/lib'

const ThemeSwitcherButton = ({ className }: { className?: string }) => {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className={cn('size-9 cursor-pointer', className)}
    >
      {theme === 'light' ? (
        <SunIcon className="size-4" />
      ) : (
        <MoonIcon className="size-4" />
      )}
    </Button>
  )
}

export { ThemeSwitcherButton }
