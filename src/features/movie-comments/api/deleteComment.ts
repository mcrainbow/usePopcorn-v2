import { supabase } from '@shared/config'

export async function deleteComment(commentId: number) {
  const { error } = await supabase
    .from('movies_comments')
    .update({ is_deleted: true })
    .eq('id', commentId)

  if (error) {
    throw new Error(error.message)
  }
}
