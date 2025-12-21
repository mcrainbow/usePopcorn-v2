import { signUpUserAPI } from '../api/SignUpResponse'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

export function useSignUp() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      signUpUserAPI(email, password),
    onSuccess: async () => {
      toast('Добро пожаловать!')
      navigate('/profile')
    },
    onError: (error: Error) => {
      toast.error(error.message)
    },
  })
}
