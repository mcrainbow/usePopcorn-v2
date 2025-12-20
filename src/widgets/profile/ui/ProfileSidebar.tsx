import { cn } from '@shared/lib'
import { ProfileSidebarItems } from '../model/types'

type ProfileSidebarProps = {
  activeTab: ProfileSidebarItems
  setActiveTab: (tab: ProfileSidebarItems) => void
}

const avtiveClassName = 'bg-card/50 text-primary'

export function ProfileSidebar({
  activeTab,
  setActiveTab,
}: ProfileSidebarProps) {
  return (
    <aside className="border-r border-border p-4">
      <h3 className="text-xl font-bold mb-5">Меню</h3>
      <ul className="flex flex-col gap-2 text-lg">
        <li
          className={cn(
            activeTab === ProfileSidebarItems.INFORMATION && avtiveClassName,
            'py-2 px-2 rounded-lg cursor-pointer'
          )}
          onClick={() => setActiveTab(ProfileSidebarItems.INFORMATION)}
        >
          {ProfileSidebarItems.INFORMATION}
        </li>
        <li
          className={cn(
            activeTab === ProfileSidebarItems.EDITING && avtiveClassName,
            'py-2 px-2 rounded-lg cursor-pointer'
          )}
          onClick={() => setActiveTab(ProfileSidebarItems.EDITING)}
        >
          {ProfileSidebarItems.EDITING}
        </li>
        <li
          className={cn(
            activeTab === ProfileSidebarItems.SETTINGS && avtiveClassName,
            'py-2 px-2 rounded-lg cursor-pointer'
          )}
          onClick={() => setActiveTab(ProfileSidebarItems.SETTINGS)}
        >
          {ProfileSidebarItems.SETTINGS}
        </li>
      </ul>
    </aside>
  )
}
