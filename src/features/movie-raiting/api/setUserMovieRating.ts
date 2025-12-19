import { supabase } from '@shared/config'

export async function setUserMovieRating(
  uid: string,
  movieId: number,
  rating: number
) {
  const { data, error } = await supabase.from('user_movie_ratings').upsert(
    {
      user_uid: uid,
      movie_id: movieId,
      rating: rating,
    },
    {
      onConflict: 'user_uid,movie_id', // ✅ Массив вместо строки!
    }
  )

  if (error) throw new Error(error.message)

  return data
}
