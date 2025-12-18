import { doc, setDoc } from 'firebase/firestore'
import { db } from '@shared/config'

export async function setUserMovieRaiting(
  uid: string,
  movieId: number,
  rating: number
) {
  try {
    await setDoc(
      doc(db, 'users', uid, 'userMovieRaitings', movieId.toString()),
      {
        id: movieId,
        rating: rating,
      }
    )
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message)
    }
    throw new Error('An unknown error occurred')
  }
}
