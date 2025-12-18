import { Link } from 'react-router-dom'

export function MovieDetailsSimiliarMovies({
  similarMovies,
}: {
  similarMovies: {
    id: number
    name: string
    alternativeName: string
    type: string
    poster: {
      url: string
      previewUrl: string
    }
    rating: {
      kp: number
      imdb: number
      filmCritics: number
      russianFilmCritics: number
      await: null | unknown
    }
    year?: number | null
  }[]
}) {
  if (!similarMovies) return null
  return (
    <div>
      <h2 className="text-2xl font-bold px-20 mb-4">Похожие фильмы</h2>
      <div className="grid grid-cols-7 gap-2 overflow-hidden px-20">
        {similarMovies
          .slice(0, 7)
          .map((similarMovie: (typeof similarMovies)[0]) => (
            <Link
              to={`/movie/${similarMovie.id}`}
              key={similarMovie.id}
              className="block"
            >
              <div>
                <img src={similarMovie.poster.url} alt={similarMovie.name} />
              </div>
              <div className="text-sm text-gray-500">
                <p>{similarMovie.name}</p>
              </div>
            </Link>
          ))}
      </div>
    </div>
  )
}
