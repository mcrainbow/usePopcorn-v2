import { Link } from 'react-router-dom'
import { Popcorn } from 'lucide-react'

export function Logo() {
  return (
    <Link to="/" className="flex items-center">
      <Popcorn className="size-6 text-primary" />
      <span className="text-2xl font-bold text-primary">usePopcorn</span>
    </Link>
  )
}
