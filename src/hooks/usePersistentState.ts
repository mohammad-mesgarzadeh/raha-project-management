import { useEffect, useRef, useState } from 'react'
import { readStorage, writeStorage } from '@/services/storage'

export function usePersistentState<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => readStorage(key, initialValue))
  const hasMounted = useRef(false)

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true
      return
    }

    writeStorage(key, state)
  }, [key, state])

  return [state, setState] as const
}
