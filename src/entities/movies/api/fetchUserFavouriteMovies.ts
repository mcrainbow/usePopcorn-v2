import { supabase } from '@shared/config'

export async function fetchUserFavouriteMovies(userUid: string) {
  if (!userUid) {
    throw new Error('User ID is required to fetch favourite movies')
  }

  const { data, error } = await supabase
    .from('favourite_movies')
    .select('*')
    .eq('user_uid', userUid)

  if (error) throw new Error(error.message)

  // Преобразуем данные из Supabase в формат, ожидаемый компонентом
  return (
    data?.map((movie) => ({
      id: movie.movie_id,
      name: movie.movie_name,
      year: movie.movie_year,
      poster: movie.movie_poster,
    })) || []
  )
}
