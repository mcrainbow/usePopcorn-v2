import { createSlice } from '@reduxjs/toolkit'
import type { Theme } from '@shared/lib'
import { getItem, setItem, THEME_STORAGE_KEY, getInitialTheme } from '@shared/lib'

const initialState = {
  theme: getInitialTheme(),
}

export const userSettingsSlice = createSlice({
  name: 'userSettings',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload
      // Сохраняем в localStorage
      setItem<Theme>(THEME_STORAGE_KEY, action.payload)
    },
  },
})

export const { setTheme } = userSettingsSlice.actions
export default userSettingsSlice.reducer

