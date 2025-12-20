import { useGetMovieComments } from '../model/hooks/useGetMovieComments'
import { buildCommentTree } from '../model/utils/buildCommentTree'
import MovieCommentsWithReplies from './MovieCommentsWithReplies'
import { CreateCommentForm } from './CreateCommentForm'

export default function MovieCommentsWrapper({ movieId }: { movieId: number }) {
  const { data, isLoading, error } = useGetMovieComments(movieId)

  const commentTree = buildCommentTree(data ?? [])

  return (
    <div className="flex flex-col gap-4 px-20 my-10 ">
      <h2 className="text-2xl font-bold">Комментарии</h2>

      {/* Форма для создания главного комментария */}
      <CreateCommentForm movieId={movieId} />

      {isLoading && <div>Loading...</div>}
      {error && <div>Error: {error.message}</div>}

      {!isLoading && !error && commentTree.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <p className="text-lg">
            Пока нет комментариев. Будьте первым, кто оставит отзыв!
          </p>
        </div>
      )}

      {commentTree.map((comment) => (
        <MovieCommentsWithReplies
          key={comment.id}
          comment={comment}
          movieId={movieId}
        />
      ))}
    </div>
  )
}
