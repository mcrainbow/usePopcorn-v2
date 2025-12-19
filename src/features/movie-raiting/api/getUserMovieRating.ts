import { supabase } from '@shared/config'

export async function getUserMovieRating(
  uid: string,
  movieId: number | undefined
) {
  const { data, error } = await supabase
    .from('user_movie_ratings')
    .select('*')
    .eq('user_uid', uid)
    .eq('movie_id', movieId)
    .maybeSingle()

  if (error) throw new Error(error.message)

  return data
}
