import { Link } from 'react-router'
import { cn } from '../../lib/utils'
import { Avatar, AvatarFallback, AvatarImage } from '../shadcn/avatar'

type UserAvatarProps = {
  imageUrl?: string | null
  name?: string | null
  className?: string
}

export const UserAvatar = ({
  imageUrl,
  name,
  className,
  ...props
}: UserAvatarProps) => {
  return (
    <Link to="/profile">
      <Avatar className={cn('size-10', className)} {...props}>
        <AvatarImage src={imageUrl} alt={name} />
        <AvatarFallback>{name.slice(0, 2).toUpperCase()}</AvatarFallback>
      </Avatar>
    </Link>
  )
}
