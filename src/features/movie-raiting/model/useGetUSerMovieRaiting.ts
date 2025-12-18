import { getUserMovieRaiting } from '../api/getUserMovieRaiting'
import { useQuery } from '@tanstack/react-query'

export function useGetUserMovieRaiting({
  uid,
  movieId,
}: {
  uid: string
  movieId: number | undefined
}) {
  return useQuery({
    queryKey: ['user', uid, 'userMovieRaitings', movieId?.toString() || ''],
    queryFn: () => getUserMovieRaiting(uid, movieId),
    enabled: !!uid && !!movieId && !!movieId.toString(),
  })
}
