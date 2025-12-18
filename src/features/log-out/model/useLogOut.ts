import { logOut } from '../api/logOutResponse'
import { useMutation } from '@tanstack/react-query'

export function useLogOut() {
  return useMutation({
    mutationFn: logOut,
    onSuccess: () => {
      console.log('Log out successful')
    },
    onError: (error: Error) => {
      console.error('Log out error:', error.message)
    },
  })
}
