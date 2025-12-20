import { supabase } from '@shared/config'

type CreateCommentParams = {
  movieId: number
  userId: string
  text: string
  parentId?: number | null
}

export async function createComment({
  movieId,
  userId,
  text,
  parentId = null,
}: CreateCommentParams) {
  const { data, error } = await supabase
    .from('movies_comments')
    .insert({
      movie_id: movieId,
      user_uid: userId,
      text: text,
      parent_id: parentId,
      is_deleted: false,
      edited: false,
    })
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return data
}

