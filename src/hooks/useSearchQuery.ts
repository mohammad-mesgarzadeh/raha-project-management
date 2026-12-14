import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

/**
 * Keeps a search input responsive while still allowing deep links such as
 * `/tasks?q=...`. The URL is only updated on blur so fast typing cannot be
 * overwritten by a lagging router update.
 */
export function useSearchQuery(key = 'q') {
  const [searchParams, setSearchParams] = useSearchParams()
  const urlValue = searchParams.get(key) ?? ''
  const [value, setValue] = useState(urlValue)

  useEffect(() => {
    setValue(urlValue)
  }, [urlValue])

  const commit = () => {
    const trimmed = value.trim()
    if (trimmed === urlValue) return

    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (trimmed) {
        next.set(key, trimmed)
      } else {
        next.delete(key)
      }
      return next
    })
  }

  return { value, setValue, commit }
}
