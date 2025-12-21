import type { CommentWithReplies } from '../model/utils/buildCommentTree'
import MovieComment from './MovieComment'

type MovieCommentsWithRepliesProps = {
  comment: CommentWithReplies
  depth?: number
  movieId: number
}

export default function MovieCommentsWithReplies({
  comment,
  depth = 0,
  movieId,
}: MovieCommentsWithRepliesProps) {
  const hasReplies = comment.replies.length > 0

  return (
    <div className="relative flex flex-col">
      <MovieComment comment={comment} movieId={movieId} />
      {hasReplies && (
        <div className="relative pl-11 flex flex-col gap-2 mt-4">
          {/* Вертикальная линия от комментария вниз до конца блока с ответами */}
          <div className="absolute left-[26px] top-[-40px] bottom-0 w-0.5 bg-border" />

          {comment.replies.map((reply) => (
            <MovieCommentsWithReplies
              key={reply.id}
              comment={reply}
              depth={depth + 1}
              movieId={movieId}
            />
          ))}
        </div>
      )}
      {/* Тонкая линия под главными комментариями (depth === 0), независимо от наличия ответов */}
      {/* {depth === 0 && <div className="h-px bg-border mt-4 mx-2" />} */}
    </div>
  )
}
