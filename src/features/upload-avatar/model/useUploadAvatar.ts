import { useMutation, useQueryClient } from '@tanstack/react-query'
import { uploadAvatar } from '../api/uploadAvatar'
import { updateAvatarUrl } from '../api/updateAvatarUrl'
import { useDispatch } from 'react-redux'
import { updateUserAvatarUrl } from '@entities/user/model/userSlice'

type UploadAvatarParams = {
  userId: string
  file: File
}

export function useUploadAvatar() {
  const queryClient = useQueryClient()
  const dispatch = useDispatch()

  return useMutation({
    mutationFn: async ({ userId, file }: UploadAvatarParams) => {
      // 1. Загружаем файл в Storage
      const avatarUrl = await uploadAvatar(userId, file)

      // 2. Обновляем URL в таблице users
      await updateAvatarUrl(userId, avatarUrl)

      return avatarUrl
    },
    onSuccess: (avatarUrl, variables) => {
      // Обновляем кеш пользователя
      queryClient.invalidateQueries({ queryKey: ['user', variables.userId] })

      // Обновляем Redux store
      dispatch(updateUserAvatarUrl(avatarUrl))
    },
  })
}
