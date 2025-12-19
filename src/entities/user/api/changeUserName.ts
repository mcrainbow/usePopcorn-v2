import { supabase } from '@shared/config'

export async function changeUserNameAPI(name: string, uid: string) {
  // const { data: authData, error: authError } = await supabase.auth.updateUser({
  //   data: { display_name: name },
  // })

  // if (authError) throw new Error(authError.message)

  const { error: userError } = await supabase
    .from('users')
    .update({ display_name: name })
    .eq('id', uid)
    .select()

  if (userError) throw new Error(userError.message)
}
