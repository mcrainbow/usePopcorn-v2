import { ProfileContent, ProfileSidebar, ProfileSidebarItems } from '@widgets/profile'
import { useState } from 'react'

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileSidebarItems>(
    ProfileSidebarItems.INFORMATION
  )
  return (
    <div className="w-2/3">
      <div className="grid grid-cols-[1fr_2fr] gap-4">
        <ProfileSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <ProfileContent activeTab={activeTab} />
      </div>
    </div>
  )
}
