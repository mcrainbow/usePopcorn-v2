import type { Movie } from '@entities/movies'
import { useNavigate } from 'react-router-dom'
import type { Dispatch, SetStateAction } from 'react'
import { FilmFactsSeperator } from '@shared/components'

export const SearchDropdownResultItem = ({
  movie,
  setSearchQuery,
}: {
  movie: Movie
  setSearchQuery: Dispatch<SetStateAction<string>>
}) => {
  const navigate = useNavigate()

  const handleClick = () => {
    setSearchQuery('')
    navigate(`/movie/${movie.id}`, { state: { movie } })
  }

  return (
    <div
      onClick={handleClick}
      className="flex items-center gap-2 py-3 cursor-pointer hover:bg-foreground/15 rounded-lg transition-colors duration-300"
    >
      <img
        src={movie.poster.url}
        alt="Movie"
        className=" h-20 rounded-lg pl-2"
      />
      <div className="flex flex-col gap-2 overflow-hidden">
        <h3 className="text-lg font-bold overflow-hidden text-ellipsis whitespace-nowrap">
          {movie.name}
        </h3>
        <FilmFactsSeperator movie={movie} separator="|" />
      </div>
    </div>
  )
}
