import { Link } from 'react-router-dom'
import { HeartIcon } from 'lucide-react'
import { Button } from '../shadcn/button'

export function FavouriteLink() {
  return (
    <Link to="/favourites">
      <Button variant="default">
        <HeartIcon className="size-4" />
      </Button>
    </Link>
  )
}
