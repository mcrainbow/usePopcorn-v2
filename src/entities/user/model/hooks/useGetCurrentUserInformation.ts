import { useQuery } from '@tanstack/react-query'
import { getUserInformationAPI } from '../../api/getUserInformation'

export function useGetCurrentUserInformation(uid: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['user', 'information', uid],
    queryFn: () => getUserInformationAPI(uid),
    enabled: !!uid,
  })
  return { data, isLoading, error }
}
