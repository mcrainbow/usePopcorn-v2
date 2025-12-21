import { useQuery } from '@tanstack/react-query'
import { checkIsMovieFavourite } from '../../api/checkIsMovieFavourite'

export function useCheckIsMovieFavourite(uid: string, movieId: number) {
  return useQuery({
    queryKey: ['favourite-movies', uid, movieId],
    queryFn: () => checkIsMovieFavourite(uid, movieId),
    enabled: !!uid && !!movieId,
  })
}
