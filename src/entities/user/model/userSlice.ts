import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { UserAuth, UserWithFavouriteMovies } from './types'

const initialState: UserAuth = {
  uid: '',
  email: '',
  displayName: null,
  photoURL: null,
  isAuthenticated: false,
  favouriteMovies: [],
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logInUser: (state, action: PayloadAction<UserWithFavouriteMovies>) => {
      state.uid = action.payload.uid
      state.email = action.payload.email || ''
      state.displayName = action.payload.displayName
      state.photoURL = action.payload.photoURL || null
      state.isAuthenticated = true
      state.favouriteMovies = action.payload.favouriteMovies
    },
    logOutUser: () => {
      return initialState
    },
    updateUserDisplayName: (state, action: PayloadAction<string>) => {
      state.displayName = action.payload
    },
  },
})

export const { logInUser, logOutUser, updateUserDisplayName } =
  userSlice.actions
export default userSlice.reducer
