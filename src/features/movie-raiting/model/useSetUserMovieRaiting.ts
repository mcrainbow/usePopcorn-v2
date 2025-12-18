import { useMutation } from '@tanstack/react-query'
import { queryClient } from '@shared/api'
import { setUserMovieRaiting } from '../api/setUserMovieRaiting'

export function useSetUserMovieRaiting({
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
      await setUserMovieRaiting(uid, movieId, rating)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['user', uid, 'userMovieRaitings', movieId.toString()],
      })
    },
    onError: (error) => {
      console.error(error)
    },
  })
}
