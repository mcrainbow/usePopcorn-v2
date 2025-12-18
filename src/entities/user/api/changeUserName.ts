import { doc, updateDoc } from 'firebase/firestore'
import { db } from '@shared/config'

export async function changeUserName(uid: string, name: string) {
  try {
    const user = await updateDoc(doc(db, 'users', uid), { displayName: name })
    return user
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message)
    }
    throw new Error('An unknown error occurred')
  }
}
