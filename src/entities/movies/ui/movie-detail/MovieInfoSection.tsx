import { type MovieDetails } from '@entities/movies'

export function MovieInfoSection({ movie }: { movie: MovieDetails }) {
  return (
    <>
      <div className="flex justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <p className="dark:text-gray-200 text-gray-800 font-light italic">
              {movie.year}
            </p>
            <span className="text-gray-400">•</span>
            <p className="dark:text-gray-200 text-gray-800 font-light italic">
              {Math.floor(movie.movieLength / 60)} часов{' '}
              {movie.movieLength % 60} мин
            </p>
          </div>
          <div className="flex gap-2">
            {movie.genres.slice(0, 3).map((genre: { name: string }) => (
              <p key={genre.name} className="text-secondary">
                {genre.name}
              </p>
            ))}
          </div>
        </div>
        <div className="flex gap-2 text-lg font-bold">
          <p>
            {movie.rating.kp}{' '}
            <span className="text-sm text-orange-500">KP</span>
          </p>
          <p>
            {movie.rating.imdb}{' '}
            <span className="text-sm text-yellow-500">IMDB</span>
          </p>
        </div>
      </div>
      <h1 className="text-2xl font-bold">{movie.name}</h1>
      <p className="text-gray-400 font-light italic">{movie.description}</p>
    </>
  )
}
