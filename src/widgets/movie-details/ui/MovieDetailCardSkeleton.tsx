import { Skeleton } from '../../../shared/components/shadcn/skeleton'

export function MovieDetailCardSkeleton() {
  return (
    <>
      <div className="grid grid-cols-[1fr_2fr] gap-4 px-20 mb-10">
        <Skeleton className="w-[400px] h-[600px] rounded-md" />
        <div className="pt-10 pl-10 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <Skeleton className="w-100 h-10 rounded-md" />
            <Skeleton className="w-8 h-8 rounded-md" />
          </div>

          <div className="flex justify-between mt-4">
            <div className="flex flex-col gap-2">
              <Skeleton className="w-30 h-6 rounded-md" />
            </div>
            <div className="flex gap-2 text-lg font-bold">
              <Skeleton className="w-20 h-6 rounded-full" />
              <Skeleton className="w-20 h-6 rounded-full" />
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <Skeleton className="w-80 h-8 rounded-full" />
            <Skeleton className="w-full h-50 rounded-md" />
          </div>
          <div className="flex justify-between mt-auto">
            <div className="flex flex-col gap-2">
              <Skeleton className="w-30 h-30 rounded-full" />
              <Skeleton className="w-full h-5 rounded-full" />
            </div>
            <div className="flex flex-col gap-2">
              <Skeleton className="w-30 h-30 rounded-full" />
              <Skeleton className="w-full h-5 rounded-full" />
            </div>
            <div className="flex flex-col gap-2">
              <Skeleton className="w-30 h-30 rounded-full" />
              <Skeleton className="w-full h-5 rounded-full" />
            </div>
            <div className="flex flex-col gap-2">
              <Skeleton className="w-30 h-30 rounded-full" />
              <Skeleton className="w-full h-5 rounded-full" />
            </div>
            <div className="flex flex-col gap-2">
              <Skeleton className="w-30 h-30 rounded-full" />
              <Skeleton className="w-full h-5 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
