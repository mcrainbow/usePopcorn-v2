export async function fetchMovieById(id: undefined | string) {
  const response = await fetch(`https://api.poiskkino.dev/v1.4/movie/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'X-API-KEY': import.meta.env.VITE_MOVIES_API_KEY,
    },
  })
  if (!response.ok) {
    throw new Error('Failed to fetch movie by id')
  }
  const data = await response.json()
  return data
}
