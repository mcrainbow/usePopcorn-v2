import { Button } from '@shared/components'
import { useLogOut } from '../model/useLogOut'
import { cn } from '@shared/lib'
import { useNavigate } from 'react-router-dom'

export function LogOutButton({
  className,
  text = 'Выйти из аккаунта',
}: {
  className?: string
  text?: string
}) {
  const navigate = useNavigate()
  const { mutate: logOutMutation } = useLogOut()
  const handleLogOut = () => {
    logOutMutation()
    navigate('/log-in', { replace: true })
  }
  return (
    <Button onClick={handleLogOut} className={cn('w-fit py-5', className)}>
      {text}
    </Button>
  )
}
