import { Skeleton } from '@shared/components'

export const SearchDropdownItemSkeleton = () => {
  return (
    <div className="flex items-center gap-2 py-2">
      <Skeleton className="w-[50px] h-15 bg-background" />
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
