import { Skeleton } from '@shared/components'
import type { Movie } from '@entities/movies'
import { useNavigate } from 'react-router-dom'
import type { Dispatch, SetStateAction } from 'react'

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
      className="flex items-center gap-2 py-2 cursor-pointer"
    >
      <img src={movie.poster.url} alt="Movie" className="w-[50px] h-15" />
      <div className="flex flex-col gap-2 w-1/3">
        <Skeleton className="w-full h-3 bg-background" />
        <div className="grid grid-cols-2 items-center gap-2">
          <Skeleton className="w-full h-3 bg-background" />
          <Skeleton className="w-full h-3 bg-background" />
        </div>
      </div>
    </div>
  )
}
