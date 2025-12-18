function getItem<T>(key: string): T | null {
  const item = localStorage.getItem(key)
  if (item === null) return null
  try {
    return JSON.parse(item) as T
  } catch {
    return item as T
  }
}

function setItem<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}

function removeItem(key: string) {
  localStorage.removeItem(key)
}

export { getItem, setItem, removeItem }
