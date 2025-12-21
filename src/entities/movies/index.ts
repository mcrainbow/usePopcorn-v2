export { type MovieDetails, type Movie } from './model/types'
export { MovieCardPoster } from './ui/movie-detail/MovieCardPoster'
export { MovieInfoSection } from './ui/movie-detail/MovieInfoSection'
export { MovieActorsSection } from './ui/movie-detail/MovieActorsSection'
export { MovieDetailsSimiliarMovies } from './ui/movie-detail/MovieDetailsSimiliarMovies'
export { searchMoviesByTitle } from './api/searchMoviesByTitle'
export { useFetchMovieById } from './model/hooks/useFetchMovieById'
export { useFetchMoviesByName } from './model/hooks/useFetchMoviesByName'
export { FavouriteMovieCard } from './ui/favourite-movies/FavouriteMovieCard'
export { FavouriteMoviesList } from './ui/favourite-movies/FavouriteMoviesList'
export { FavouriteMovieCardSkeleton } from './ui/favourite-movies/FavouriteMovieCardSkeleton'
export {
  addMovieToFavourite,
  removeMovieFromFavourite,
} from './api/setUserFavouriteMovies'
export { fetchUserFavouriteMovies } from './api/fetchUserFavouriteMovies'
export { useCheckIsMovieFavourite } from './model/hooks/useCheckIsMovieFavourite'
