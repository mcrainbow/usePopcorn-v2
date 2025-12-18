import { signUp } from '../api/SignUpResponse'
import { useMutation } from '@tanstack/react-query'
import type { UserAuthResponse } from '@/entities/user/model/types'
import { logInUser } from '@entities/user'
import { useDispatch } from 'react-redux'
import { fetchUserFavouriteMovies } from '@entities/movies'

export function useSignUp() {
  const dispatch = useDispatch()
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      signUp(email, password),
    onSuccess: async (user: UserAuthResponse) => {
      try {
        const favouriteMovies = await fetchUserFavouriteMovies(user.uid)
        dispatch(
          logInUser({
            uid: user.uid,
            email: user.email || '',
            displayName: '',
            favouriteMovies: favouriteMovies || [],
            photoURL: '',
          })
        )
      } catch (error) {
        console.log(error)
      }
    },
    onError: (error: Error) => {
      console.error('Sign up error:', error.message)
    },
  })
}
