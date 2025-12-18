import { useMutation } from '@tanstack/react-query'
import { addMovieToFavourite } from '@entities/movies'
import { queryClient } from '@shared/api'

export function useAddMovieToFavourites(
  userId: string,
  movie: { name: string; year: number; poster: string; id: number }
) {
  const result = useMutation({
    mutationFn: () => addMovieToFavourite(userId, movie),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['favourite-movies', userId],
      })
    },
  })
  return result
}
