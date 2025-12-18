import { useFetchMovieById } from '@entities/movies'
import { useParams } from 'react-router-dom'
import { MovieDetailsCard } from '@widgets/movie-details'

export function MoviePage() {
  const { id } = useParams()
  const { data: movie, isLoading } = useFetchMovieById(id)
  if (isLoading) return <div>Loading...</div>
  return (
    <div>
      <MovieDetailsCard movie={movie} />
    </div>
  )
}
