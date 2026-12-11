import { useEffect, useState } from 'react'

const query = '(prefers-reduced-motion: reduce)'

function readPreference() {
  return typeof window !== 'undefined' && window.matchMedia?.(query).matches === true
}

export default function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(readPreference)

  useEffect(() => {
    if (!window.matchMedia) return undefined

    const mediaQuery = window.matchMedia(query)
    const updatePreference = (event) => setPrefersReducedMotion(event.matches)
    setPrefersReducedMotion(mediaQuery.matches)
    mediaQuery.addEventListener?.('change', updatePreference)

    return () => mediaQuery.removeEventListener?.('change', updatePreference)
  }, [])

  return prefersReducedMotion
}
