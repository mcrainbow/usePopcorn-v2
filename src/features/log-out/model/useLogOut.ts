import { logOutUserAPI } from '../api/logOutResponse'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

export function useLogOut() {
  const navigate = useNavigate()
  return useMutation({
    mutationFn: logOutUserAPI,
    onSuccess: () => {
      console.log('Log out successful')
      navigate('/log-in')
    },
    onError: (error: Error) => {
      console.error('Log out error:', error.message)
    },
  })
}
