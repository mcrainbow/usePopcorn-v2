import { supabase } from '@shared/config'

export async function getMovieCommentsAPI(movieId: number) {
  // Сначала получаем комментарии
  const { data: comments, error: commentsError } = await supabase
    .from('movies_comments')
    .select('*')
    .eq('movie_id', movieId)
    .order('created_at', { ascending: false })

  if (commentsError) {
    throw new Error(commentsError.message)
  }

  if (!comments || comments.length === 0) {
    return []
  }

  // Получаем уникальные user_uid из комментариев
  const userIds = [...new Set(comments.map((comment) => comment.user_uid))]

  // Получаем данные пользователей
  const { data: users, error: usersError } = await supabase
    .from('users')
    .select('id, email, display_name, avatar_url')
    .in('id', userIds)

  if (usersError) {
    throw new Error(usersError.message)
  }

  // Объединяем комментарии с данными пользователей
  const commentsWithUsers = comments.map((comment) => ({
    ...comment,
    user: users?.find((user) => user.id === comment.user_uid) || null,
  }))

  return commentsWithUsers
}
