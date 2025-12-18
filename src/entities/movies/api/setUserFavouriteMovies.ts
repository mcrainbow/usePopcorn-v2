import { deleteDoc, doc, setDoc } from 'firebase/firestore'
import { db } from '@shared/config'

const addMovieToFavourite = async (
  userId: string,
  movie: { poster: string; id: number; name: string; year: number }
) => {
  try {
    await setDoc(
      doc(db, 'users', userId, 'favouriteMovies', movie.id.toString()),
      {
        poster: movie.poster,
        id: movie.id,
        name: movie.name,
        year: movie.year,
      },
      { merge: true }
    )
  } catch (error) {
    console.error(error)
    throw error
  }
}

const removeMovieFromFavourite = async (userId: string, movieId: number) => {
  try {
    await deleteDoc(
      doc(db, 'users', userId, 'favouriteMovies', movieId.toString())
    )
  } catch (err) {
    console.log(err)
    throw err
  }
}

export { addMovieToFavourite, removeMovieFromFavourite }
