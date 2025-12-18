import { doc, getDoc } from 'firebase/firestore'
import { db } from '@shared/config'

export async function getUserInformation(uid: string) {
  try {
    const user = await getDoc(doc(db, 'users', uid))
    return user.data()
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message)
    }
    throw new Error('An unknown error occurred')
  }
}
