import type { MovieDetails } from '../../model/types'

export function MovieActorsSection({
  persons,
}: {
  persons: MovieDetails['persons']
}) {
  return (
    <div className="grid grid-cols-5 gap-4 mt-auto">
      {persons.slice(0, 5).map((person: (typeof persons)[0]) => (
        <div
          key={person.name}
          className="rounded-lg overflow-hidden border border-border"
        >
          <div className="h-50 overflow-hidden">
            <img
              src={person.photo}
              alt={person.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-sm px-2 py-1 text-center">
            <p title={person.name}>
              {person.name.length > 15
                ? person.name.slice(0, 15) + '...'
                : person.name}
            </p>
            <p title={person.description}>
              {person.description.length > 15
                ? person.description.slice(0, 15) + '...'
                : person.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
