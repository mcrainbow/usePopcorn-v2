export const minToHours = (minutes: number) => {
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60

  if (hours > 0) {
    return `${hours}ч ${remainingMinutes}м`
  }
  return `${remainingMinutes}мин`
}
