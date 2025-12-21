import { Button } from '@shared/components'
import { useDeleteComment } from '../model/hooks/useDeleteComment'
import { Trash2 } from 'lucide-react'

type DeleteCommentButtonProps = {
  commentId: number
  movieId: number
}

export function DeleteCommentButton({
  commentId,
  movieId,
}: DeleteCommentButtonProps) {
  const { mutate: deleteComment, isPending } = useDeleteComment()

  const handleDelete = () => {
    if (confirm('Вы уверены, что хотите удалить этот комментарий?')) {
      deleteComment({ commentId, movieId })
    }
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleDelete}
      disabled={isPending}
      className="text-destructive hover:text-destructive hover:bg-destructive/10"
    >
      <Trash2 className="size-4" />
      {isPending ? 'Удаление...' : 'Удалить'}
    </Button>
  )
}
