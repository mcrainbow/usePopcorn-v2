export function MovieCardPoster({
  posterUrl,
  movieName,
}: {
  posterUrl: string
  movieName: string
}) {
  return (
    <div>
      <img src={posterUrl} alt={movieName} />
    </div>
  )
}
