type UserAuthResponse = {
  uid: string
  email: string | null
  displayName: string | null
  photoURL?: string | null
}

type UserAuth = UserAuthResponse & {
  isAuthenticated: boolean
  favouriteMovies: {
    name: string
    year: number
    poster: string
    id: number
  }[]
}

type FavouriteMovie = {
  name: string
  year: number
  poster: string
  id: number
}

type UserWithFavouriteMovies = UserAuthResponse & {
  favouriteMovies: FavouriteMovie[]
}

export type {
  UserAuth,
  UserAuthResponse,
  UserWithFavouriteMovies,
  FavouriteMovie,
}
