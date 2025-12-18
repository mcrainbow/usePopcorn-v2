import { useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@shared/components'
import { cn } from '@shared/lib'

type AvatarUploadProps = {
  photoURL?: string | null
  name?: string
  onFileSelect: (file: File) => void
  className?: string
}

export function AvatarUpload({
  photoURL,
  name = 'User',
  onFileSelect,
  className,
}: AvatarUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileSelect(file)
    }
    // Сбрасываем значение input, чтобы можно было выбрать тот же файл снова
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const hasAvatar = !!photoURL

  return (
    <div
      className={cn('relative inline-block cursor-pointer', className)}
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
      />

      {hasAvatar ? (
        <div className="relative">
          <Avatar className="size-32">
            <AvatarImage src={photoURL} alt={name} />
            <AvatarFallback>{name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          {isHovered && (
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
  )
}
