function StarRating({ rating = 0.5 }: { rating?: number }) {
  const fillPercentage = Math.max(0, Math.min(1, rating))

  return (
    <div className="relative inline-block w-7 h-7">
      {/* Фоновая звезда (пустая) */}
      <svg
        className="absolute top-0 left-0 w-7 h-7 text-card"
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="black"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>

      {/* Закрашенная часть звезды */}
      <div
        className="absolute top-0 left-0 h-7 overflow-hidden"
        style={{ width: `${fillPercentage * 100}%` }}
      >
        <svg
          className="w-7 h-7 text-yellow-500"
          viewBox="0 0 24 24"
          fill="currentColor"
          stroke="black"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </div>
    </div>
  )
}

export { StarRating }
