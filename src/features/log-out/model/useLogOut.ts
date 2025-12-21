import { logOutUserAPI } from '../api/logOutResponse'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { logOutUser } from '@entities/user'
import { useDispatch } from 'react-redux'

export function useLogOut() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  return useMutation({
    mutationFn: logOutUserAPI,
    onSuccess: () => {
      dispatch(logOutUser())
      toast.success('Log out successful')
      navigate('/log-in')
    },
    onError: (error: Error) => {
      console.error('Log out error:', error.message)
    },
  })
}
