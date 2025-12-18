import { SearchDropdownItemSkeleton } from './SearchDropdownItemSkeleton'

export const SearchDropdownSkeleton = () => {
  return (
    <div className="absolute top-full left-0 w-full py-3 px-4 border-primary dark:border-white/10 border border-t-0 bg-card/85 rounded-bl-lg  rounded-br-lg">
      <SearchDropdownItemSkeleton />
      <SearchDropdownItemSkeleton />
      <SearchDropdownItemSkeleton />
      <SearchDropdownItemSkeleton />
    </div>
  )
}
