import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '@widgets'
import { FavouritePage, LogInPageComponent, MoviePage } from '@pages'
import { SignUpPage } from '@pages'
import { ProfilePage } from '@pages'

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <div>Hello World</div>,
      },
      {
        path: '/log-in',
        element: <LogInPageComponent />,
      },
      {
        path: '/movie/:id',
        element: <MoviePage />,
      },
      {
        path: '/favourites',
        element: <FavouritePage />,
      },
      {
        path: '/sign-up',
        element: <SignUpPage />,
      },
      {
        path: '/profile',
        element: <ProfilePage />,
      },
    ],
  },
])

export default router

// TODO: Add Favourites Page + Render Favourites Movies + Add variant when no favourites movies
