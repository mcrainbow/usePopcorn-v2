import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createComment } from '../../api/createComment'

type CreateCommentParams = {
  movieId: number
  userId: string
  text: string
  parentId?: number | null
}

export function useCreateComment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (params: CreateCommentParams) => createComment(params),
    onSuccess: (_, variables) => {
      // Инвалидируем кеш комментариев для этого фильма
      queryClient.invalidateQueries({
        queryKey: ['movie-comments', variables.movieId],
      })
    },
  })
}

