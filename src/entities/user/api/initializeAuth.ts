// features/auth/api/authAPI.ts
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '@shared/config'
import type { UserAuthResponse } from '../model/types'

export const initializeAuth = (): Promise<UserAuthResponse | null> => {
  return new Promise((resolve) => {
    // onAuthStateChanged слушает изменения состояния авторизации
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // Юзер авторизирован
        const user: UserAuthResponse = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
        }
        resolve(user)
      } else {
        // Юзер не авторизирован
        resolve(null)
      }

      // Отписываемся после первой проверки
      unsubscribe()
    })
  })
}
