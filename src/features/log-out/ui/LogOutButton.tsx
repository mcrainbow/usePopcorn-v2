import { Button } from '@shared/components'
import { useLogOut } from '../model/useLogOut'

export function LogOutButton() {
  const { mutate: logOutMutation } = useLogOut()
  return <Button onClick={() => logOutMutation()}>Log Out</Button>
}
