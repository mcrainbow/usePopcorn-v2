import { auth } from '@shared/config'
import { signOut } from 'firebase/auth'

export async function logOut() {
  try {
    await signOut(auth)
  } catch (error) {
    console.error('Log out error:', error)
  }
}
