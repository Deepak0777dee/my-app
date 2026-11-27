import { useEffect, useState } from 'react'

export function useLocalStorage<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? fallback : JSON.parse(saved) as T
    } catch {
      return fallback
    }
  })
  const [storageError, setStorageError] = useState(false)

  useEffect(() => {
    let failed = false
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      failed = true
    }
    // Report errors from synchronizing with the browser storage API.
    // oxlint-disable-next-line react/set-state-in-effect
    setStorageError(failed)
  }, [key, value])

  return { value, setValue, storageError }
}
