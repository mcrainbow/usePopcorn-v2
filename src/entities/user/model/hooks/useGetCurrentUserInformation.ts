import { useQuery } from '@tanstack/react-query'
import { getUserInformation } from '../../api/getUserInformation'

export function useGetCurrentUserInformation(uid: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['user', 'information', uid],
    queryFn: () => getUserInformation(uid),
    enabled: !!uid,
  })
  return { data, isLoading, error }
}
