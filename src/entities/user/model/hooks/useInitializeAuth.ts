// features/auth/model/useInitializeAuth.ts
import { useQuery } from '@tanstack/react-query'
import { initializeAuth, logInUser } from '@entities/user'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { useFetchUserFavouriteMovies } from './useFetchUserFavouriteMovies'
import { useGetCurrentUserInformation } from './useGetCurrentUserInformation'

export const useInitializeAuth = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['auth', 'check'],
    queryFn: initializeAuth,
    staleTime: Infinity,
    retry: false,
  })

  const { data: favouriteMovies } = useFetchUserFavouriteMovies(data?.uid || '')

  const { data: userInformation } = useGetCurrentUserInformation(
    data?.uid || ''
  )
  const dispatch = useDispatch()

  useEffect(() => {
    if (
      data !== undefined &&
      data !== null &&
      favouriteMovies !== undefined &&
      userInformation !== undefined
    ) {
      dispatch(
        logInUser({
          uid: data.uid,
          email: data.email || '',
          displayName: userInformation?.displayName || '',
          favouriteMovies: favouriteMovies || [],
          photoURL: userInformation?.photoURL || '',
        })
      )
    }
  }, [data, dispatch, favouriteMovies, userInformation])

  return { isLoading, error }
}
