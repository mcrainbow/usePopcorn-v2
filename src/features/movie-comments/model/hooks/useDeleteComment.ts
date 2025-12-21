import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteComment } from '../../api/deleteComment'

type DeleteCommentParams = {
  commentId: number
  movieId: number
}

export function useDeleteComment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ commentId }: DeleteCommentParams) =>
      deleteComment(commentId),
    onSuccess: (_, variables) => {
      // Инвалидируем кеш комментариев для этого фильма
      queryClient.invalidateQueries({
        queryKey: ['movie-comments', variables.movieId],
      })
    },
  })
}
