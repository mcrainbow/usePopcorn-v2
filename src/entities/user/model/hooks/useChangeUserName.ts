import { useMutation } from '@tanstack/react-query'
import { changeUserName } from '../../api/changeUserName'

export function useChangeUserName() {
  return useMutation({
    mutationFn: ({ uid, name }: { uid: string; name: string }) =>
      changeUserName(uid, name),
    onSuccess: () => {},
    onError: (error) => {
      console.error(error)
    },
  })
}
