import { Button } from '@shared/components'
import { HeartIcon } from 'lucide-react'
import { type MovieDetails } from '@entities/movies'
import { useAddMovieToFavourites } from '../model/useAddMovieToFavourite'

import { useSelector } from 'react-redux'
import type { RootState } from '@/app/store/store'
import { useRemoveMovieFromFavourite } from '../model/useRemoveMovieFromFavourite'
import { useCheckIsMovieFavourite } from '@entities/movies'
import { useMemo } from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@shared/components'

export function AddToFavouriteButton({
  movie,
  className,
}: {
  movie: MovieDetails
  isFavourite: boolean
  className?: string
}) {
  const { uid } = useSelector((state: RootState) => state.user)
  const { mutate: addMovieToFavourite, isPending } = useAddMovieToFavourites(
    uid,
    {
      name: movie.name,
      id: movie.id,
      poster: movie.poster.url,
      year: movie.year,
    }
  )

  const { data: isFavouriteMovie } = useCheckIsMovieFavourite(uid, movie.id)

  const isFavourite = useMemo(() => {
    if (!isFavouriteMovie) return false
    return isFavouriteMovie?.length > 0
  }, [isFavouriteMovie])

  const { mutate: removeMovieFromFavourite, isPending: isPendingRemove } =
    useRemoveMovieFromFavourite(uid, movie.id)

  const handleAddFavouriteMovie = () => {
    if (isFavourite) {
      removeMovieFromFavourite()
    } else {
      addMovieToFavourite()
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={handleAddFavouriteMovie}
          className={`${
            isFavourite ? 'bg-primary' : ' bg-gray-500/50'
          } cursor-pointer disabled:bg-gray-900 ${className}`}
          disabled={isPending || isPendingRemove}
        >
          <HeartIcon className="size-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent className="text-xs bg-foreground">
        <p>{isFavourite ? 'Удалить из избранного' : 'Добавить в избранное'}</p>
      </TooltipContent>
    </Tooltip>
  )
}
