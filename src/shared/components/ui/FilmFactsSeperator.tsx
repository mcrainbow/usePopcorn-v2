import { minToHours } from '../../lib'
import { type Movie, type MovieDetails } from '@entities/movies'
import React from 'react'

export function FilmFactsSeperator({
  movie,
  separator,
}: {
  movie: Movie | MovieDetails
  separator: string
}) {
  const array = [
    movie.year > 0 && movie.year !== null ? movie.year + 'г.' : '',
    movie.ageRating > 0 && movie.ageRating !== null
      ? `${movie.ageRating}+`
      : '',
    movie.movieLength > 0 && movie.movieLength !== null
      ? minToHours(movie.movieLength)
      : '',
  ].filter((fact) => fact !== '')

  return (
    <div className="flex items-center gap-2">
      {array.map((item, index) => (
        <React.Fragment key={item}>
          <p>{item}</p>
          {index < array.length - 1 && <p>{separator}</p>}
        </React.Fragment>
      ))}
    </div>
  )
}
