import type { Movie } from '@entities/movies'
import { SearchDropdownResultItem } from './SearchDropdownResultItem'
import type { Dispatch, SetStateAction } from 'react'

const SearchDropdownResults = ({
  movies,
  setSearchQuery,
}: {
  movies: Movie[]
  setSearchQuery: Dispatch<SetStateAction<string>>
}) => {
  return (
    <>
      <h2 className="text-lg font-bold">Результаты поиска</h2>
      <div className="flex flex-col gap-2">
        {movies.map((movie) => (
          <SearchDropdownResultItem
            key={movie.id}
            movie={movie}
            setSearchQuery={setSearchQuery}
          />
        ))}
      </div>
    </>
  )
}

export { SearchDropdownResults }
