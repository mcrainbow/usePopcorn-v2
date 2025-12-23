import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '@app/store/store'
import { setTheme } from '@entities/user'
import type { Theme } from '@shared/lib'

export function useTheme() {
  const theme = useSelector((state: RootState) => state.userSettings.theme)
  const dispatch = useDispatch()

  const handleSetTheme = (newTheme: Theme) => {
    dispatch(setTheme(newTheme))
  }

  return { theme, setTheme: handleSetTheme }
}
