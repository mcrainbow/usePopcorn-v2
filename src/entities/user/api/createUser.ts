import { Timestamp, setDoc, doc } from 'firebase/firestore'
import { db } from '@shared/config'

export async function createUser(uid: string, email: string) {
  try {
    await setDoc(doc(db, 'users', uid), {
      email,
      uid,
      createdAt: Timestamp.now(),
      displayName: email.split('@')[0],
    })
  } catch (error) {
    console.error(error)
    throw error
  }
}
