import { TrashIcon } from 'lucide-react'
import { useRemoveMovieFromFavourite } from '../model/useRemoveMovieFromFavourite'
import { useSelector } from 'react-redux'
import type { RootState } from '@/app/store/store'

export function RemoveFromFavouriteCardButton({
  movie,
}: {
  movie: {
    name: string
    year: number
    poster: string
    id: number
  }
}) {
  const { uid } = useSelector((state: RootState) => state.user)
  const { mutate: removeFavouriteMovie } = useRemoveMovieFromFavourite(
    uid,
    movie.id
  )
  const handleRemoveFromFavourite = () => {
    removeFavouriteMovie()
  }

  return (
    <button
      onClick={handleRemoveFromFavourite}
      className="text-red-500 hover:text-red-600 cursor-pointer absolute top-0 right-0 "
    >
      <TrashIcon className="size-4" />
    </button>
  )
}

// TODO: Создать фунцию котора удаляет фыильм из списка
