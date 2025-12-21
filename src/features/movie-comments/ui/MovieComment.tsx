import type { Comment } from '../model/types'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@shared/components/shadcn/avatar'
import { ReplyCommentButton } from './ReplyCommentButton'
import { DeleteCommentButton } from './DeleteCommentButton'
import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'

type MovieCommentProps = {
  comment: Comment
  movieId: number
}

export default function MovieComment({ comment, movieId }: MovieCommentProps) {
  const { uid } = useSelector((state: RootState) => state.user)
  const isAuthor = uid === comment.user_uid
  const isDeleted = comment.is_deleted

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <div className="flex items-center gap-2">
          <Avatar className="size-15 cursor-pointer border">
            <AvatarImage
              src={comment.user.avatar_url}
              alt={comment.user.display_name}
            />
            <AvatarFallback>
              {comment.user.display_name.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>
        <div className="flex flex-col gap-1 flex-1">
          <span className="text-lg font-bold">{comment.user.display_name}</span>
          {isDeleted ? (
            <p className="text-md text-muted-foreground italic">
              Комментарий удален
            </p>
          ) : (
            <p className="text-md">{comment.text}</p>
          )}
        </div>
      </div>
      {!isDeleted && (
        <div className="pl-[68px] flex items-center gap-2">
          <ReplyCommentButton comment={comment} movieId={movieId} />
          {isAuthor && (
            <DeleteCommentButton commentId={comment.id} movieId={movieId} />
          )}
        </div>
      )}
    </div>
  )
}
