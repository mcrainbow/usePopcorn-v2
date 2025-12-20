import { useState } from 'react'
import { Button, Input } from '@shared/components'
import { useCreateComment } from '../model/hooks/useCreateComment'
import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'
import { Link } from 'react-router-dom'
import type { Comment } from '../model/types'

type ReplyCommentButtonProps = {
  comment: Comment
  movieId: number
}

export function ReplyCommentButton({
  comment,
  movieId,
}: ReplyCommentButtonProps) {
  const { isAuthenticated, uid } = useSelector(
    (state: RootState) => state.user
  )
  const [isReplying, setIsReplying] = useState(false)
  const [text, setText] = useState('')
  const { mutate: createComment, isPending } = useCreateComment()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!text.trim()) {
      return
    }

    if (!uid) {
      return
    }

    createComment(
      {
        movieId,
        userId: uid,
        text: text.trim(),
        parentId: comment.id, // Ответ на этот комментарий
      },
      {
        onSuccess: () => {
          setText('')
          setIsReplying(false)
        },
      }
    )
  }

  if (!isAuthenticated) {
    return (
      <Link
        to="/log-in"
        className="text-sm text-primary hover:underline"
      >
        Войдите, чтобы ответить
      </Link>
    )
  }

  if (!isReplying) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsReplying(true)}
        className="text-sm"
      >
        Ответить
      </Button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mt-2">
      <Input
        type="text"
        placeholder="Напишите ответ..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isPending}
        autoFocus
      />
      <div className="flex gap-2 justify-end">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            setIsReplying(false)
            setText('')
          }}
          disabled={isPending}
        >
          Отмена
        </Button>
        <Button type="submit" size="sm" disabled={isPending || !text.trim()}>
          {isPending ? 'Отправка...' : 'Отправить'}
        </Button>
      </div>
    </form>
  )
}

