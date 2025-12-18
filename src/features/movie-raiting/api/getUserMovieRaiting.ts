import { doc, getDoc } from 'firebase/firestore'
import { db } from '@shared/config'

export async function getUserMovieRaiting(
  uid: string,
  movieId: number | undefined
) {
  try {
    const docRef = doc(
      db,
      'users',
      uid,
      'userMovieRaitings',
      movieId?.toString() || ''
    )
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return docSnap.data()
    }
    return null
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message)
    }
    throw new Error('An unknown error occurred')
  }
}
