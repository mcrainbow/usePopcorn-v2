import { createBrowserRouter } from 'react-router-dom'
import { AppLayoutMain, AppLayoutSecondary } from '@widgets'
import { FavouritePage, LogInPageComponent, MoviePage } from '@pages'
import { SignUpPage } from '@pages'
import { ProfilePage } from '@pages'
import { ProtectedRouteFromGuest } from './ProtectedRouteFromGuest'
import { ProtectedRouteFromUser } from './ProtectedRouteFromUser'
import { AuthChoicePage } from '@pages/auth-choice/ui/AuthChoicePage'

const router = createBrowserRouter([
  {
    element: <AppLayoutMain />,
    children: [
      {
        path: '/',
        element: <div>Hello World</div>,
      },
      {
        path: '/movie/:id',
        element: <MoviePage />,
      },
      {
        path: '/favourites',
        element: (
          <ProtectedRouteFromGuest>
            <FavouritePage />
          </ProtectedRouteFromGuest>
        ),
      },
      {
        path: '/profile',
        element: (
          <ProtectedRouteFromGuest>
            <ProfilePage />
          </ProtectedRouteFromGuest>
        ),
      },
    ],
  },
  {
    element: <AppLayoutSecondary />,
    children: [
      {
        path: '/log-in',
        element: (
          <ProtectedRouteFromUser>
            <LogInPageComponent />
          </ProtectedRouteFromUser>
        ),
      },
      {
        path: '/sign-up',
        element: (
          <ProtectedRouteFromUser>
            <SignUpPage />
          </ProtectedRouteFromUser>
        ),
      },
      {
        path: '/auth-choice',
        element: (
          <ProtectedRouteFromUser>
            <AuthChoicePage />
          </ProtectedRouteFromUser>
        ),
      },
    ],
  },
])

export default router

// TODO: Add Favourites Page + Render Favourites Movies + Add variant when no favourites movies
