import { FavouriteMoviesWrapper } from '@widgets/favourite-movies'

export function FavouritePage() {
  return (
    <div className="pb-15">
      <h2 className="text-4xl font-bold text-center mb-10">
        Ваши избранные фильмы
      </h2>
      <FavouriteMoviesWrapper />
    </div>
  )
}
