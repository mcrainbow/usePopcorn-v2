import { Button } from '@shared/components'
import { useChangeUserName, updateUserDisplayName } from '@entities/user'
import { useSelector } from 'react-redux'
import { type RootState } from '@app/store/store'
import { useDispatch } from 'react-redux'

export function ChangeNameProfileButton({ name }: { name: string }) {
  const dispatch = useDispatch()
  const { uid } = useSelector((state: RootState) => state.user)
  const { mutate: changeUserName, isPending } = useChangeUserName()

  function handleChangeName() {
    changeUserName({ uid, name })
    dispatch(updateUserDisplayName(name))
  }

  return (
    <Button
      onClick={handleChangeName}
      disabled={isPending}
      variant="outline"
      className="hover:text-primary cursor-pointer"
    >
      Сохранить
    </Button>
  )
}
