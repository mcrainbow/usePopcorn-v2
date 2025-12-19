import { signUpUserAPI } from '../api/SignUpResponse'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

export function useSignUp() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      signUpUserAPI(email, password),
    onSuccess: async (user) => {
      try {
        console.log(user)
        navigate('/profile')
      } catch (error) {
        console.log(error)
      }
    },
    onError: (error: Error) => {
      console.error('Sign up error:', error.message)
    },
  })
}
