import { supabase } from '@shared/config'

export async function createUser(uid: string, email: string) {
  const { data, error } = await supabase.from('users').insert({
    email: email,
    uid: uid, // ← Изменить uid на uuid
    displayName: email.split('@')[0],
    avatarUrl: null,
  })

  if (error) throw new Error(error.message)

  console.log(data)
  return data
}
