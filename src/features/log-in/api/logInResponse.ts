import { supabase } from '@shared/config'

export async function logInUserAPI(email: string, password: string) {
  try {
    const { data } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    console.log(data)
    return data
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message)
    }
    throw new Error('An unknown error occurred while logging in')
  }
}
