import { useMutation } from '@tanstack/react-query'
import { queryClient } from '@shared/api'
import { setUserMovieRating } from '../api/setUserMovieRating'
import { toast } from 'react-toastify'

export function useSetUserMovieRating({
  uid,
  movieId,
  rating,
}: {
  uid: string
  movieId: number
  rating: number
}) {
  return useMutation<
    void,
    Error,
    { uid: string; movieId: number; rating: number }
  >({
    mutationFn: async () => {
      console.log(uid)
      await setUserMovieRating(uid, movieId, rating)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['user', uid, 'userMovieRaitings', movieId.toString()],
      })
      toast.success('Рейтинг сохранен')
    },
    onError: (error) => {
      console.error(error)
    },
  })
}
