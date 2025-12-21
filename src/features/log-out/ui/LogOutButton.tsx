import { Button } from '@shared/components'
import { useLogOut } from '../model/useLogOut'
import { cn } from '@shared/lib'

export function LogOutButton({
  className,
  text = 'Выйти из аккаунта',
}: {
  className?: string
  text?: string
}) {
  const { mutate: logOutMutation } = useLogOut()
  return (
    <Button
      onClick={() => logOutMutation()}
      className={cn('w-fit py-5', className)}
    >
      {text}
    </Button>
  )
}
