import { supabase } from '../../../shared/config/supabaseConfig'

export async function checkIsMovieFavourite(uid: string, movieId: number) {
  const { data, error } = await supabase
    .from('favourite_movies')
    .select('*')
    .eq('user_uid', uid)
    .eq('movie_id', movieId)

  if (error) {
    throw error
  }

  return data
}
