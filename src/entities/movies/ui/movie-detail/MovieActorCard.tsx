import { Link } from 'react-router-dom'
import type { MovieDetails } from '../../model/types'

export default function MovieActorCard({
  person,
}: {
  person: MovieDetails['persons'][0]
}) {
  if (person.photo === null) return null
  const name = person.name ?? person.enName

  return (
    <Link
      to={`/person/${person.id}`}
      key={person.name}
      className="rounded-lg overflow-hidden"
    >
      <div className="h-40 overflow-hidden rounded-full border border-border">
        <img
          src={person.photo}
          alt={person.name}
          className="w-full h-full object-cover rounded-full"
        />
      </div>
      <div className="text-sm px-2 py-1 text-center">
        <p title={name}>
          {name.length > 15 ? name.slice(0, 15) + '...' : name}
        </p>
        <p title={person.description}>
          {person.description && person.description.length > 15
            ? person.description.slice(0, 15) + '...'
            : person.description}
        </p>
      </div>
    </Link>
  )
}
