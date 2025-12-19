import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  uid: '',
  email: '',
  displayName: null,
  photoURL: null,
  isAuthenticated: false,
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserInformation: (state, action) => {
      state.uid = action.payload.uid
      state.email = action.payload.email || ''
      state.displayName = action.payload.displayName
      state.photoURL = action.payload.photoURL || null
      state.isAuthenticated = true
    },
    logOutUser: () => {
      return initialState
    },
    updateUserDisplayName: (state, action) => {
      state!.displayName = action.payload
    },
  },
})

export const { setUserInformation, logOutUser, updateUserDisplayName } =
  userSlice.actions
export default userSlice.reducer
