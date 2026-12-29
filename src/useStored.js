import { useEffect, useState } from 'react'

// useState that survives a page reload.
export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage is unavailable */ }
  }, [key, value])
  return [value, setValue]
}
