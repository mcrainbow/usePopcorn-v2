import { useQuery } from '@tanstack/react-query'
import { fetchMovieById } from '../../api/fetchMovieById'

export function useFetchMovieById(id: undefined | string) {
  const result = useQuery({
    queryKey: ['movie', id],
    queryFn: () => fetchMovieById(id),
  })
  return result
}
