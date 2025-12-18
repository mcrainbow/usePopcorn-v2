import type { RootState } from '@/app/store/store'
import { type MovieDetails } from '@entities/movies'
import {
  MovieActorsSection,
  MovieCardPoster,
  MovieInfoSection,
  MovieDetailsSimiliarMovies,
} from '@entities/movies'
import { AddToFavouriteButton } from '@features/favourite-movie'
import { useSelector } from 'react-redux'
import {
  StarRaitingWrapper,
  useGetUserMovieRaiting,
} from '@features/movie-raiting'

export function MovieDetailsCard({
  movie,
}: {
  movie: MovieDetails | undefined
}) {
  const { uid } = useSelector((state: RootState) => state.user)
  const { favouriteMovies } = useSelector((state: RootState) => state.user)

  const { data: userMovieRaiting } = useGetUserMovieRaiting({
    uid: uid,
    movieId: movie?.id,
  })

  if (!movie) return null
  const isFavourite = favouriteMovies.some(
    (favMovie) => favMovie.id === movie.id
  )

  // Безопасно получаем рейтинг из данных
  const currentRating = userMovieRaiting?.rating ?? 0

  return (
    <>
      <div className="grid grid-cols-[1fr_2fr] gap-4 px-20 mb-10">
        <MovieCardPoster posterUrl={movie.poster.url} movieName={movie.name} />
        <div className="pt-10 pl-10 flex flex-col gap-4">
          <MovieInfoSection movie={movie} />
          <MovieActorsSection persons={movie.persons} />
          <AddToFavouriteButton
            movie={movie as MovieDetails}
            isFavourite={isFavourite}
            className="w-fit"
          />
          <StarRaitingWrapper
            key={`rating-${uid}-${movie?.id}`}
            uid={uid}
            movieId={movie?.id}
            rating={currentRating}
          />
        </div>
      </div>
      <MovieDetailsSimiliarMovies similarMovies={movie.similarMovies} />
    </>
  )
}
