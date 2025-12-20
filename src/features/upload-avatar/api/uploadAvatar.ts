import { supabase } from '@shared/config'

/**
 * Загружает аватар пользователя в Supabase Storage
 * @param userId - ID пользователя
 * @param file - Файл изображения
 * @returns URL загруженного аватара
 */
export async function uploadAvatar(
  userId: string,
  file: File
): Promise<string> {
  // Создаем уникальное имя файла
  const fileExt = file.name.split('.').pop()
  const fileName = `${userId}-${Date.now()}.${fileExt}`
  const filePath = `${userId}/${fileName}`

  // Загружаем файл в Storage bucket 'avatars'
  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: true, // Перезаписываем, если файл уже существует
    })

  if (uploadError) {
    throw new Error(`Failed to upload avatar: ${uploadError.message}`)
  }

  // Получаем публичный URL файла
  const {
    data: { publicUrl },
  } = supabase.storage.from('avatars').getPublicUrl(filePath)

  return publicUrl
}
