import { Logo, UserAvatar } from '@shared/components'
import { ThemeSwitcherButton } from '@features/theme-switcher'
import { SearchMovieInputWithDropdown } from '@features/search-movie'
import { FavouriteLink } from '@shared/components'
import { LogOutButton } from '@features/log-out'
import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'

export default function Header() {
  const { isAuthenticated, displayName, photoURL } = useSelector(
    (state: RootState) => state.user
  )
  return (
    <header className="bg-card/95 backdrop-blur-sm border-b-2 py-3 px-4">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
        <Logo />
        <SearchMovieInputWithDropdown />
        <div className="flex items-center gap-4">
          <ThemeSwitcherButton />

          {isAuthenticated ? <FavouriteLink /> : <LogOutButton />}

          <UserAvatar
            imageUrl={photoURL}
            name={displayName || 'Unknown'}
            className="cursor-pointer border border-border"
          />
        </div>
      </div>
    </header>
  )
}
