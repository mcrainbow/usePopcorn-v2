import { useMutation } from '@tanstack/react-query'
import { removeMovieFromFavourite } from '@entities/movies'
import { queryClient } from '@shared/api'
import { toast } from 'react-toastify'

export function useRemoveMovieFromFavourite(userId: string, movieId: number) {
  const result = useMutation({
    mutationFn: () => removeMovieFromFavourite(userId, movieId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['favourite-movies', userId],
      })
      toast.success('Фильм удален из избранного')
    },
    onError: (error: Error) => console.error(error),
  })
  return result
}
