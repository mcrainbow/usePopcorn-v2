// pages/login/api/useLogIn.ts
import { useMutation } from '@tanstack/react-query'
import { logInUserAPI } from '../api/logInResponse' // ← Импортируешь функцию
import { useNavigate } from 'react-router-dom'
import { getUserInformationAPI } from '../../../entities/user/api/getUserInformation'
import { setUserInformation } from '../../../entities/user/model/userSlice'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'

export function useLogIn() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      logInUserAPI(email, password),

    onSuccess: async (data) => {
      const userData = await getUserInformationAPI(data.user?.id)
      dispatch(
        setUserInformation({
          uid: userData.id,
          email: userData.email,
          displayName: userData.display_name,
          photoURL: userData.photo_url,
        })
      )
      toast('Добро пожаловать!')
      navigate('/profile')
    },

    onError: (error: Error) => {
      toast.error(error.message)
    },
  })
}
