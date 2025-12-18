import { useState, useEffect } from 'react'
import { StarRaiting } from './StarRaiting'
import { Button } from '@shared/components'
import { useSetUserMovieRaiting } from '../model/useSetUserMovieRaiting'

export function StarRaitingWrapper({
  uid,
  movieId,
  rating,
}: {
  uid: string
  movieId: number | undefined
  rating: number
}) {
  const [selectedRating, setSelectedRating] = useState<number>(rating)
  const [hoveredRating, setHoveredRating] = useState<number>(0)

  useEffect(() => {
    setSelectedRating(rating)
  }, [rating])

  const { mutate: setUserMovieRaiting } = useSetUserMovieRaiting({
    uid: uid,
    movieId: movieId ?? 0,
    rating: selectedRating,
  })

  const handleSaveRating = () => {
    setUserMovieRaiting({
      uid: uid,
      movieId: movieId ?? 0,
      rating: selectedRating,
    })
  }

  const handleMouseEnter = (
    index: number,
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const width = rect.width

    // Проверяем, что курсор действительно внутри звезды (с небольшим запасом)
    if (x >= 0 && x <= width) {
      // Если курсор на левой половине - 0.5, иначе 1.0
      const half = x < width / 2 ? 0.5 : 1.0
      setHoveredRating(index + half)
    }
  }

  const handleMouseMove = (
    index: number,
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const width = rect.width

    // Проверяем, что курсор действительно внутри звезды
    if (x >= 0 && x <= width) {
      const half = x < width / 2 ? 0.5 : 1.0
      setHoveredRating(index + half)
    } else {
      // Если курсор вышел за границы, используем полное заполнение
      setHoveredRating(index + 1)
    }
  }

  const handleMouseLeave = () => {
    setHoveredRating(0) // Сбрасываем hover, чтобы показывался selectedRating
  }

  const handleClick = (
    index: number,
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const width = rect.width
    // Если клик на левой половине - 0.5, иначе 1.0
    const half = x < width / 2 ? 0.5 : 1.0
    setSelectedRating(index + half)
  }

  // Используем hoveredRating если есть, иначе selectedRating
  const displayRating = hoveredRating > 0 ? hoveredRating : selectedRating

  return (
    <div className="flex gap-3 items-center">
      <p className="text-xl text-yellow-500 mb-2 font-bold w-[30px]">
        {displayRating}
      </p>
      <div className="flex items-center gap-1">
        {Array.from({ length: 10 }).map((_, index) => {
          // Вычисляем рейтинг для каждой звезды
          let starRating = 0
          if (displayRating > index + 1) {
            // Звезда полностью заполнена
            starRating = 1.0
          } else if (displayRating > index) {
            // Звезда частично заполнена
            const fractional = displayRating - index
            starRating = Math.min(1.0, fractional)
          }

          return (
            <div
              key={index}
              onMouseEnter={(e) => handleMouseEnter(index, e)}
              onMouseMove={(e) => handleMouseMove(index, e)}
              onMouseLeave={handleMouseLeave}
              onClick={(e) => handleClick(index, e)}
              className="cursor-pointer"
            >
              <StarRaiting rating={starRating} />
            </div>
          )
        })}
      </div>
      <Button onClick={handleSaveRating}>Сохранить</Button>
    </div>
  )
}
