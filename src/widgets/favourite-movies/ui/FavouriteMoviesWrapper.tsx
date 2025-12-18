import {
  RemoveFromFavouriteCardButton,
  useFetchUserFavouriteMovies,
} from '@features/favourite-movie'
import { FavouriteMoviesList } from '@entities/movies'
import { FavouriteMovieCard } from '@entities/movies'
import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'

export function FavouriteMoviesWrapper() {
  const { uid } = useSelector((state: RootState) => state.user)
  const { data: favouritesMovies, error } = useFetchUserFavouriteMovies(uid)

  if (error || !favouritesMovies) return null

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
