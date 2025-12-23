import { fetchUserFavouriteMovies } from '@entities/movies'
import { useInfiniteQuery } from '@tanstack/react-query'

export function useFetchUserFavouriteMovies(userId: string) {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching,
  } = useInfiniteQuery({
    queryKey: ['favourite-movies', userId],
    queryFn: ({ pageParam = 0 }) => {
      return fetchUserFavouriteMovies(userId, pageParam)
    },
    enabled: !!userId, // Запрос выполнится только если userId не пустой
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  })

  // Объединяем все страницы в один массив фильмов
  const allMovies = data?.pages.flatMap((page) => page.movies) ?? []

  return {
    data: allMovies,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching,
  }
}
