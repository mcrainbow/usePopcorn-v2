import {
  RemoveFromFavouriteCardButton,
  useFetchUserFavouriteMovies,
} from '@features/favourite-movie'
import {
  FavouriteMoviesList,
  FavouriteMovieCard,
  FavouriteMovieCardSkeleton,
} from '@entities/movies'
import { useSelector } from 'react-redux'
import type { RootState } from '@app/store/store'
import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { Spinner } from '@shared/components'

export function FavouriteMoviesWrapper() {
  const { uid } = useSelector((state: RootState) => state.user)
  const observerTarget = useRef<HTMLDivElement>(null)

  const {
    data: favouritesMovies,
    error,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching,
  } = useFetchUserFavouriteMovies(uid)

  // Intersection Observer для автоматической загрузки при прокрутке
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage()
        }
      },
      {
        threshold: 0.1,
        rootMargin: '100px', // Начинаем загрузку за 100px до конца
      }
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  if (isLoading) {
    return (
      <FavouriteMoviesList>
        {Array.from({ length: 8 }).map((_, index) => (
          <FavouriteMovieCardSkeleton key={index} />
        ))}
      </FavouriteMoviesList>
    )
  }

  if (error || !favouritesMovies) {
    return null
  }

  if (favouritesMovies.length === 0) {
    return <div>У вас пока нет избранных фильмов</div>
  }

  return (
    <div className="flex flex-col gap-4">
      <FavouriteMoviesList>
        {favouritesMovies.map((movie, index) => (
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: index * 0.05, // Плавное появление с задержкой
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            <FavouriteMovieCard
              movie={movie}
              button={<RemoveFromFavouriteCardButton movie={movie} />}
            />
          </motion.div>
        ))}
      </FavouriteMoviesList>

      {/* Элемент для отслеживания прокрутки */}
      {hasNextPage && (
        <div ref={observerTarget} className="h-4 w-full" />
      )}

      {/* Спиннер загрузки - показываем сразу после списка */}
      {(isFetchingNextPage || (isFetching && hasNextPage)) && (
        <div className="flex justify-center items-center py-8 w-full min-h-[100px]">
          <Spinner size="lg" />
        </div>
      )}
    </div>
  )
}
