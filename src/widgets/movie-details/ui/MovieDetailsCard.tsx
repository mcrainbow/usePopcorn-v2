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
  StarRatingWrapper,
  useGetUserMovieRating,
} from '@features/movie-raiting'
import MovieCommentsWrapper from '../../../features/movie-comments/ui/MovieCommentsWrapper'

export function MovieDetailsCard({
  movie,
}: {
  movie: MovieDetails | undefined
}) {
  const { uid } = useSelector((state: RootState) => state.user)

  const { data: userMovieRating } = useGetUserMovieRating({
    uid: uid,
    movieId: movie?.id,
  })

  if (!movie) return null

  // Безопасно получаем рейтинг из данных
  const currentRating = userMovieRating?.rating ?? 0

  return (
    <>
      <div className="grid grid-cols-[1fr_2fr] gap-4 px-20 mb-10">
        <MovieCardPoster posterUrl={movie.poster.url} movieName={movie.name} />
        <div className="pt-10 pl-10 flex flex-col gap-4">
          <MovieInfoSection movie={movie} />
          <MovieActorsSection persons={movie.persons} />
          <AddToFavouriteButton
            movie={movie as MovieDetails}
            isFavourite={false}
            className="w-fit"
          />
          <StarRatingWrapper
            key={`rating-${uid}-${movie?.id}`}
            uid={uid}
            movieId={movie?.id}
            rating={currentRating}
          />
        </div>
      </div>
      <MovieDetailsSimiliarMovies similarMovies={movie.similarMovies} />
      <MovieCommentsWrapper movieId={movie.id} />
    </>
  )
}
