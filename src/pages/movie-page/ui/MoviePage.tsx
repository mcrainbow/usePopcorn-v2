import { useFetchMovieById } from '@entities/movies'
import { useParams } from 'react-router-dom'
import { MovieDetailsCard } from '@widgets/movie-details'
import { MovieDetailCardSkeleton } from '@widgets/movie-details/ui/MovieDetailCardSkeleton'

export function MoviePage() {
  const { id } = useParams()
  const { data: movie, isLoading } = useFetchMovieById(id)
  if (isLoading) return <MovieDetailCardSkeleton />
  return <MovieDetailsCard movie={movie} />
}
