import { Button } from '@shared/components'
import { HeartIcon } from 'lucide-react'
import { type MovieDetails } from '@entities/movies'
import { useAddMovieToFavourites } from '../model/useAddMovieToFavourite'

import { useSelector } from 'react-redux'
import type { RootState } from '@/app/store/store'
import { useRemoveMovieFromFavourite } from '../model/useRemoveMovieFromFavourite'

export function AddToFavouriteButton({
  movie,
  isFavourite = false,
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
    <Button
      onClick={handleAddFavouriteMovie}
      className={`${
        isFavourite ? 'bg-primary' : 'bg-accent'
      } cursor-pointer disabled:bg-gray-600 ${className}`}
      disabled={isPending || isPendingRemove}
    >
      <HeartIcon className="size-4" />
    </Button>
  )
}

// TODO: Проверят ьесли фильм уже сохарнен то удалить его
