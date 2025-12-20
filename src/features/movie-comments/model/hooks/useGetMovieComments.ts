import { getMovieCommentsAPI } from '../../api/getMovieCommentsAPI'
import { useQuery } from '@tanstack/react-query'

export const useGetMovieComments = (movieId: number) => {
  return useQuery({
    queryKey: ['movie-comments', movieId],
    queryFn: () => getMovieCommentsAPI(movieId),
  })
}
