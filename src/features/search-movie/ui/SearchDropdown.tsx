import type { Movie } from '@entities/movies'
import { SearchDropdownResults } from './SearchDropdownResults/SearchDropdownResults'
import { SearchDropdownSkeleton } from './SearchDropdownSkeleton/SearchDropdownSkeleton'
import type { Dispatch, SetStateAction } from 'react'

const SearchDropdown = ({
  isLoading,
  movies,
  setSearchQuery,
}: {
  isLoading: boolean
  movies: Movie[]
  setSearchQuery: Dispatch<SetStateAction<string>>
}) => {
  return (
    <div className="absolute top-full left-0 w-full py-3 px-4 border-primary dark:border-white/10 border border-t-0 bg-card/85 rounded-bl-lg  rounded-br-lg">
      <h2 className="text-lg font-bold">Результаты поиска</h2>
      {isLoading ? (
        <SearchDropdownSkeleton />
      ) : (
        <>
          <SearchDropdownResults
            movies={movies || []}
            setSearchQuery={setSearchQuery}
          />
        </>
      )}
    </div>
  )
}

export { SearchDropdown }
