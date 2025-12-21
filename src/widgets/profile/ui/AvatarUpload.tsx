import { useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@shared/components'
import { cn } from '@shared/lib'
import { useUploadAvatar } from '@features/upload-avatar'
import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'

type AvatarUploadProps = {
  photoURL?: string | null
  name?: string
  className?: string
}

export function AvatarUpload({
  photoURL,
  name = 'User',
  className,
}: AvatarUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const { uid } = useSelector((state: RootState) => state.user)
  const { mutate: uploadAvatar, isPending, error } = useUploadAvatar()

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && uid) {
      uploadAvatar({ userId: uid, file })
    }
    // Сбрасываем значение input, чтобы можно было выбрать тот же файл снова
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const hasAvatar = !!photoURL

  return (
    <div className={cn('flex flex-col items-start gap-2', className)}>
      <div
        className={cn('relative inline-block cursor-pointer', {
          'opacity-50 pointer-events-none': isPending,
        })}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
          disabled={isPending}
        />

        {hasAvatar ? (
          <div className="relative">
            <Avatar className="size-40">
              <AvatarImage src={photoURL} alt={name} />
              <AvatarFallback>{name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            {isHovered && !isPending && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full transition-opacity">
                <Plus className="size-8 text-white" />
              </div>
            )}
          </div>
        ) : (
          <div className="size-32 rounded-full bg-muted flex items-center justify-center border-2 border-dashed border-border hover:border-primary transition-colors">
            <Plus className="size-8 text-muted-foreground" />
          </div>
        )}
      </div>
      {isPending && (
        <p className="text-sm text-muted-foreground">Загрузка аватара...</p>
      )}
      {error && (
        <p className="text-sm text-destructive">
          Ошибка загрузки: {error.message}
        </p>
      )}
    </div>
  )
}
