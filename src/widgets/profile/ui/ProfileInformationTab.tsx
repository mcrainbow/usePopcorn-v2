import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'
import { AvatarUpload } from '../ui/AvatarUpload'

export function ProfileInformationTab() {
  const { photoURL, displayName } = useSelector(
    (state: RootState) => state.user
  )

  const handleFileSelect = (file: File) => {
    // Здесь вы можете реализовать свою логику загрузки
    console.log('Selected file:', file)
  }

  return (
    <div>
      <div>
        <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
        <AvatarUpload
          photoURL={photoURL}
          name={displayName || 'User'}
          onFileSelect={handleFileSelect}
        />
      </div>
    </div>
  )
}
