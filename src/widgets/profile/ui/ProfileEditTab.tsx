import { Input } from '@shared/components'
import { useSelector } from 'react-redux'
import { type RootState } from '@app/store/store'
import { useState } from 'react'
import { ChangeNameProfileButton } from '@features/change-name'

export function ProfileEditTab() {
  const { email, displayName } = useSelector((state: RootState) => state.user)
  const [name, setName] = useState(displayName || '')
  return (
    <div>
      <h1 className="text-2xl font-bold">Редактирование профиля</h1>
      <div className="flex flex-col gap-4 mt-5 px-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="name">Имя</label>
          <div className="flex items-center gap-2">
            <Input
              type="text"
              id="name"
              className="input w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <ChangeNameProfileButton name={name} />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email">Email</label>
          <Input
            type="email"
            id="email"
            className="input"
            value={email || ''}
            disabled
          />
        </div>
      </div>
    </div>
  )
}
