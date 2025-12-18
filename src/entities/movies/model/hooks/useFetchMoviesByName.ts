import { searchMoviesByTitle } from '../../api/searchMoviesByTitle'
import { useQuery } from '@tanstack/react-query'

export function useFetchMoviesByName(
  title: string,
  page?: number,
  limit?: number
) {
  const result = useQuery({
    queryKey: ['movies', title],
    queryFn: () => searchMoviesByTitle(title, page, limit),
    enabled: !!title && title.length > 2,
    staleTime: Infinity,
    gcTime: Infinity,
  })
  return result
}
