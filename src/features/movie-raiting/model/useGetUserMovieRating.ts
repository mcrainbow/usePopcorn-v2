import { getUserMovieRating } from '../api/getUserMovieRating'
import { useQuery } from '@tanstack/react-query'

export function useGetUserMovieRating({
  uid,
  movieId,
}: {
  uid: string
  movieId: number | undefined
}) {
  return useQuery({
    queryKey: ['user', uid, 'userMovieRaitings', movieId?.toString() || ''],
    queryFn: () => {
      return getUserMovieRating(uid, movieId)
    },
    enabled: !!uid && !!movieId,
  })
}
