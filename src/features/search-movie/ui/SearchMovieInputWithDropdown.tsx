import * as React from 'react'
import { SearchMovieInput } from './SearchMovieInput'
import { SearchDropdown } from './SearchDropdown'
import { useRef, useState, useEffect } from 'react'
import { useFetchMoviesByName } from '@entities/movies'
import { useDebounce } from '@shared/lib'

const SearchMovieInputWithDropdown: React.FunctionComponent = () => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const debouncedSearchQuery = useDebounce(searchQuery, 2000)
  const { data, isLoading } = useFetchMoviesByName(debouncedSearchQuery, 1, 5)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative w-full max-w-3xl" ref={wrapperRef}>
      <SearchMovieInput
        onValueChange={setSearchQuery}
        onFocus={() => {
          if (searchQuery.length > 2) {
            setIsOpen(true)
          }
        }}
        isOpen={isOpen}
      />
      {isOpen && data?.docs && (
        <SearchDropdown
          isLoading={isLoading}
          movies={data?.docs}
          setSearchQuery={setSearchQuery}
        />
      )}
    </div>
  )
}

export { SearchMovieInputWithDropdown }
