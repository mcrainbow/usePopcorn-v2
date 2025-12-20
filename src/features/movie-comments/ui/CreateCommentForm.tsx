import { useState } from 'react'
import { Button, Input } from '@shared/components'
import { useCreateComment } from '../model/hooks/useCreateComment'
import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'
import { Link } from 'react-router-dom'

type CreateCommentFormProps = {
  movieId: number
}

export function CreateCommentForm({ movieId }: CreateCommentFormProps) {
  const { isAuthenticated, uid } = useSelector(
    (state: RootState) => state.user
  )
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
        parentId: null, // Главный комментарий
      },
      {
        onSuccess: () => {
          setText('') // Очищаем форму после успешной отправки
        },
      }
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="p-4 border border-border rounded-lg bg-card/50">
        <p className="text-muted-foreground">
          Чтобы оставить комментарий,{' '}
          <Link to="/log-in" className="text-primary hover:underline">
            войдите
          </Link>{' '}
          или{' '}
          <Link to="/sign-up" className="text-primary hover:underline">
            зарегистрируйтесь
          </Link>
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <Input
        type="text"
        placeholder="Напишите комментарий..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isPending}
      />
      <div className="flex justify-end">
        <Button type="submit" disabled={isPending || !text.trim()}>
          {isPending ? 'Отправка...' : 'Отправить'}
        </Button>
      </div>
    </form>
  )
}

