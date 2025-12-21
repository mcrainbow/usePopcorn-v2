import { Link } from 'react-router-dom'

export default function MovieDetailsSimiliarMoviesItem({
  movie,
}: {
  movie: {
    id: number
    name: string
    year: number
    poster: string
  }
}) {
  return (
    <div className="flex relative w-45 group">
      <Link
        to={`/movie/${movie.id}`}
        className="flex items-center gap-2 w-full h-full relative overflow-hidden rounded-lg"
      >
        <img
          src={movie.poster}
          alt={movie.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {/* Затемненный градиент снизу - всегда видим */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
        {/* Текст с названием и годом - появляется при наведении */}
        <div className="flex flex-col absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="text-md font-bold text-white">{movie.name}</h3>
          <p className="text-sm text-gray-300">{movie.year}</p>
        </div>
      </Link>
    </div>
  )
}
