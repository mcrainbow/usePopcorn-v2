import { Skeleton } from '@shared/components'

export function FavouriteMovieCardSkeleton() {
  return (
    <div className="flex relative w-70 h-[400px]">
      <div className="flex items-center gap-2 w-full h-full relative overflow-hidden rounded-lg">
        {/* Skeleton для постера фильма с фиксированной высотой */}
        <Skeleton className="w-full h-full rounded-lg bg-card" />
        {/* Skeleton для названия и года фильма внизу */}
        <div className="flex flex-col gap-2 absolute bottom-0 left-0 right-0 p-4">
          <Skeleton className="h-5 w-3/4 bg-muted/80" />
          <Skeleton className="h-4 w-1/3 bg-muted/80" />
        </div>
      </div>
    </div>
  )
}
