import { supabase } from '@shared/config'

/**
 * Обновляет URL аватара в таблице users
 * @param userId - ID пользователя
 * @param avatarUrl - URL аватара
 */
export async function updateAvatarUrl(
  userId: string,
  avatarUrl: string
): Promise<void> {
  const { error } = await supabase
    .from('users')
    .update({ avatar_url: avatarUrl })
    .eq('id', userId)

  if (error) {
    throw new Error(`Failed to update avatar URL: ${error.message}`)
  }
}
