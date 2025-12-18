// pages/login/api/useLogIn.ts
import { useMutation } from '@tanstack/react-query'
import { logIn } from '../api/logInResponse' // ← Импортируешь функцию
import { useNavigate } from 'react-router-dom'
import { logInUser } from '@entities/user'
import { useDispatch } from 'react-redux'
import type { UserAuthResponse } from '@/entities/user/model/types'
import { fetchUserFavouriteMovies } from '@entities/movies'
import { getUserInformation } from '@entities/user'

export function useLogIn() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      logIn(email, password),

    onSuccess: async (user: UserAuthResponse) => {
      try {
        const favouriteMovies = await fetchUserFavouriteMovies(user.uid)
        const userInformation = await getUserInformation(user.uid)
        console.log(userInformation)
        dispatch(
          logInUser({
            uid: user.uid,
            email: user.email || '',
            displayName: userInformation?.displayName || '',
            favouriteMovies: favouriteMovies || [],
            photoURL: userInformation?.photoURL || '',
          })
        )
      } catch (error) {
        console.log(error)
      }
      navigate('/')
    },

    onError: (error: Error) => {
      console.error('Login error:', error.message)
    },
  })
}
