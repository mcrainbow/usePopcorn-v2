import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'
import { AvatarUpload } from '../ui/AvatarUpload'

export function ProfileInformationTab() {
  const { photoURL, displayName, email } = useSelector(
    (state: RootState) => state.user
  )

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Информация о пользователе</h2>
      <div className="flex gap-8 px-4 items-center">
        <AvatarUpload photoURL={photoURL} name={displayName || 'User'} />
        <div className="flex flex-col gap-4">
          <p className="font-bold text-2xl text-primary">
            {displayName || 'User'}
          </p>
          <p className="text-muted-foreground text-xl">{email}</p>
        </div>
      </div>
    </div>
  )
}
