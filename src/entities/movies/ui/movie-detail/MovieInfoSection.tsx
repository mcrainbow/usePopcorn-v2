import { type MovieDetails } from '@entities/movies'
import { FilmFactsSeperator } from '@shared/components'

export function MovieInfoSection({ movie }: { movie: MovieDetails }) {
  return (
    <>
      <div className="flex justify-between mt-4">
        <div className="flex flex-col gap-2">
          <FilmFactsSeperator movie={movie} separator="•" />
          <p className="text-md font-light italic text-gray-300">
            {movie.genres
              .slice(0, 3)
              .map((genre) => genre.name)
              .join(', ')}
          </p>
        </div>
        <div className="flex gap-2 text-lg font-bold">
          <p>
            {movie.rating.kp}{' '}
            <span className="text-sm text-orange-500">KP</span>
          </p>
          {movie.rating.imdb > 0 && movie.rating.imdb !== null && (
            <p>
              {movie.rating.imdb}{' '}
              <span className="text-sm text-yellow-500">IMDB</span>
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-2 mt-4">
        <h1 className="text-2xl font-bold">{movie.name}</h1>
        <p className="text-gray-400 font-light italic">{movie.description}</p>
      </div>
    </>
  )
}
