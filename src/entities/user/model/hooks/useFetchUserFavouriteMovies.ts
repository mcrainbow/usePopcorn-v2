import { fetchUserFavouriteMovies } from '@entities/movies'
import { useQuery } from '@tanstack/react-query'

export function useFetchUserFavouriteMovies(userId: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['favourite-movies', userId],
    queryFn: () => {
      return fetchUserFavouriteMovies(userId)
    },
    enabled: !!userId, // Запрос выполнится только если userId не пустой
  })

  return { data, isLoading, error }
}
