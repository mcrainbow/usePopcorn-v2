import { supabase } from '@shared/config'

const addMovieToFavourite = async (
  userId: string,
  movie: { poster: string; id: number; name: string; year: number }
) => {
  const { data, error } = await supabase.from('favourite_movies').insert({
    user_uid: userId,
    movie_id: movie.id,
    movie_name: movie.name,
    movie_year: movie.year,
    movie_poster: movie.poster,
  })

  if (error) throw new Error(error.message)

  return data
}

const removeMovieFromFavourite = async (userId: string, movieId: number) => {
  const { data, error } = await supabase
    .from('favourite_movies')
    .delete()
    .eq('user_uid', userId)
    .eq('movie_id', movieId)

  if (error) throw new Error(error.message)

  return data
}

export { addMovieToFavourite, removeMovieFromFavourite }
