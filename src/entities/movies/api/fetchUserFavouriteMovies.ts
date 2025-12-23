import { supabase } from '@shared/config'

const PAGE_SIZE = 8 // Количество фильмов на странице

export async function fetchUserFavouriteMovies(
  userUid: string,
  page: number = 0
) {
  if (!userUid) {
    throw new Error('User ID is required to fetch favourite movies')
  }

  const from = page * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  const { data, error, count } = await supabase
    .from('favourite_movies')
    .select('*', { count: 'exact' })
    .eq('user_uid', userUid)
    .range(from, to)

  if (error) throw new Error(error.message)

  // Преобразуем данные из Supabase в формат, ожидаемый компонентом
  const movies =
    data?.map((movie) => ({
      id: movie.movie_id,
      name: movie.movie_name,
      year: movie.movie_year,
      poster: movie.movie_poster,
    })) || []

  // Определяем, есть ли еще страницы
  const hasNextPage = count ? (page + 1) * PAGE_SIZE < count : false

  return {
    movies,
    nextPage: hasNextPage ? page + 1 : undefined,
    hasNextPage,
  }
}
