export async function searchMoviesByTitle(
  title: string,
  page: number = 1,
  limit: number = 10
) {
  const response = await fetch(
    `https://api.poiskkino.dev/v1.4/movie/search?page=${page}&limit=${limit}&query=${title}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-API-KEY': import.meta.env.VITE_MOVIES_API_KEY,
      },
    }
  )
  if (!response.ok) {
    throw new Error('Failed to fetch movies by title')
  }
  const data = await response.json()
  return data
}
