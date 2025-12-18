import { db } from '@shared/config'
import { collection, getDocs } from 'firebase/firestore'

type FavouriteMovie = {
  id: number
  name: string
  year: number
  poster: string
}

export async function fetchUserFavouriteMovies(userId: string) {
  if (!userId) {
    throw new Error('User ID is required to fetch favourite movies')
  }

  try {
    const res = await getDocs(
      collection(db, 'users', userId, 'favouriteMovies')
    )

    const movies: FavouriteMovie[] = res.docs.map((doc) => {
      const data = doc.data()
      return {
        id: data.id as number,
        name: data.name as string,
        year: data.year as number,
        poster: data.poster as string,
      }
    })

    return movies
  } catch (err) {
    console.error(err)
    throw err
  }
}
