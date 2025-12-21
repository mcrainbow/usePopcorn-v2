import {
  RemoveFromFavouriteCardButton,
  useFetchUserFavouriteMovies,
} from '@features/favourite-movie'
import {
  FavouriteMoviesList,
  FavouriteMovieCard,
  FavouriteMovieCardSkeleton,
} from '@entities/movies'
import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'

export function FavouriteMoviesWrapper() {
  const { uid } = useSelector((state: RootState) => state.user)

  const {
    data: favouritesMovies,
    error,
    isLoading,
  } = useFetchUserFavouriteMovies(uid)

  if (isLoading) {
    return (
      <FavouriteMoviesList>
        {Array.from({ length: 8 }).map((_, index) => (
          <FavouriteMovieCardSkeleton key={index} />
        ))}
      </FavouriteMoviesList>
    )
  }

  if (error || !favouritesMovies) {
    return null
  }

  if (favouritesMovies.length === 0) {
    return <div>У вас пока нет избранных фильмов</div>
  }

  return (
    <div>
      <FavouriteMoviesList>
        {favouritesMovies.map((movie) => (
          <FavouriteMovieCard
            key={movie.id}
            movie={movie}
            button={<RemoveFromFavouriteCardButton movie={movie} />}
          />
        ))}
      </FavouriteMoviesList>
    </div>
  )
}
