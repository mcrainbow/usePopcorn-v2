import type { MovieDetails } from '../../model/types'
import MovieActorCard from './MovieActorCard'

export function MovieActorsSection({
  persons,
}: {
  persons: MovieDetails['persons']
}) {
  return (
    <div className=" mt-auto">
      <h3 className="text-lg font-bold mb-3">Актеры из фильма</h3>
      <div className="grid grid-cols-5 gap-4">
        {persons.slice(0, 5).map((person: (typeof persons)[0]) => (
          <MovieActorCard key={person.id} person={person} />
        ))}
      </div>
    </div>
  )
}
