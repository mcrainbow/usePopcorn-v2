import { LogOutButton } from '../../../features/log-out'
import { ThemeSwitcherButton } from '../../../features/theme-switcher'

export function ProfileSettingsTab() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Настройки</h2>
      <div className="flex flex-col gap-4 px-4">
        <div className="flex gap-2 items-center">
          <p className="text-foreground text-lg">Сменить тему: </p>
          <ThemeSwitcherButton className="size-8" />
        </div>
        <LogOutButton className="w-fit py-5" text="Выйти" />
      </div>
    </div>
  )
}
