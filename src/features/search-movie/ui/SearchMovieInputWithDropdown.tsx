import * as React from 'react'
import { SearchDropdown } from './SearchDropdown'
import { useRef, useState, useEffect, useMemo } from 'react'
import { useFetchMoviesByName } from '@entities/movies'
import { useDebounce } from '@shared/lib'

const SearchMovieInputWithDropdown: React.FunctionComponent = () => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const debouncedSearchQuery = useDebounce(searchQuery, 500)

  const { data, isLoading } = useFetchMoviesByName(debouncedSearchQuery, 1, 5)

  const isOpen = useMemo(() => {
    // Если текущий запрос пустой - закрываем сразу
    if (searchQuery.length === 0 || searchQuery.length <= 2) return false
    // Иначе проверяем debounced значение
    return debouncedSearchQuery.length > 2 && isDropdownOpen
  }, [searchQuery, debouncedSearchQuery, isDropdownOpen])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative w-full max-w-3xl" ref={wrapperRef}>
      <input
        placeholder="Search movie"
        className={`w-full px-4 py-2 bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10  text-foreground placeholder-muted-foreground focus:outline-none focus:ring-0 focus:border-primary outline-none shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 hover:border-primary rounded-lg ${
          isOpen ? 'rounded-bl-none rounded-br-none' : ''
        }`}
        onChange={(e) => setSearchQuery(e.target.value)}
        onFocus={() => setIsDropdownOpen(true)}
        value={searchQuery}
      />
      {isOpen && (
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
