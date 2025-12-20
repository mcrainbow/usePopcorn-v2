import { ProfileSidebarItems } from '../model/types'
import { ProfileInformationTab } from '@widgets/profile'
import { ProfileSettingsTab } from '@widgets/profile'
import { ProfileEditTab } from '@widgets/profile'

type ProfileContentProps = {
  activeTab: ProfileSidebarItems
}

export function ProfileContent({ activeTab }: ProfileContentProps) {
  let content = null
  switch (activeTab) {
    case ProfileSidebarItems.INFORMATION:
      content = <ProfileInformationTab />
      break
    case ProfileSidebarItems.SETTINGS:
      content = <ProfileSettingsTab />
      break
    case ProfileSidebarItems.EDITING:
      content = <ProfileEditTab />
      break
  }
  return <div className="px-5">{content}</div>
}
