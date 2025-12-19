import { supabase } from '@shared/config'

export async function logOutUserAPI() {
  try {
    await supabase.auth.signOut()
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message)
    }
    throw new Error('An unknown error occurred while logging out')
  }
}
