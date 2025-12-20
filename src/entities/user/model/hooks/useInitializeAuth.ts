// features/auth/model/useInitializeAuth.ts
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { initializeAuth, setUserInformation } from '@entities/user'
import { useEffect } from 'react'
import { supabase } from '@shared/config'
import type { User } from '@supabase/supabase-js'
import { getUserInformationAPI } from '@entities/user'
import { useDispatch } from 'react-redux'

export const useInitializeAuth = () => {
  const queryClient = useQueryClient()
  const dispatch = useDispatch()
  const { data, isLoading, error } = useQuery({
    queryKey: ['auth', 'session'],
    queryFn: initializeAuth,
    staleTime: Infinity,
    retry: false,
  })

  const { data: userData } = useQuery({
    queryKey: ['user', data?.id],
    queryFn: () => getUserInformationAPI(data?.id),
    enabled: !!data?.id,
  })

  useEffect(() => {
    // Подписываемся на изменения состояния авторизации
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      // Обновляем кеш React Query при изменении состояния авторизации
      queryClient.setQueryData<User | null>(
        ['auth', 'session'],
        session?.user ?? null
      )
    })

    // Отписываемся при размонтировании компонента
    return () => {
      subscription.unsubscribe()
    }
  }, [queryClient])

  useEffect(() => {
    if (userData) {
      dispatch(
        setUserInformation({
          uid: userData.id,
          email: userData.email,
          displayName: userData.display_name,
          photoURL: userData.avatar_url,
        })
      )
    }
  }, [userData, dispatch])

  return { data, isLoading, error }
}
