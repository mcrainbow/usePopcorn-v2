import { useMutation } from '@tanstack/react-query'
import { changeUserNameAPI } from '../../api/changeUserName'

export function useChangeUserName(name: string, uid: string) {
  return useMutation({
    mutationFn: () => changeUserNameAPI(name, uid),
    onSuccess: () => {},
    onError: (error) => {
      console.error(error)
    },
  })
}
