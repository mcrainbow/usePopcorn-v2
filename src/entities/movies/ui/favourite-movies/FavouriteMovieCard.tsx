import { Link } from 'react-router-dom'

export function FavouriteMovieCard({
  movie,
  button,
}: {
  movie: {
    name: string
    year: number
    poster: string
    id: number
  }
  button?: React.ReactNode
}) {
  console.log(movie)
  return (
    <div className="flex relative w-70 group">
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
          <h3 className="text-lg font-bold text-white">{movie.name}</h3>
          <p className="text-sm text-gray-300">{movie.year}</p>
        </div>
      </Link>
      {button && (
        <div
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
          }}
          title="Remove from favourites"
        >
          {button}
        </div>
      )}
    </div>
  )
}
