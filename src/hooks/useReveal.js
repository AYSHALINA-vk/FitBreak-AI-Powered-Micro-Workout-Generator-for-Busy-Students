import { useEffect, useRef, useState } from 'react'
import useReducedMotion from './useReducedMotion.js'

function observerAvailable() {
  return typeof window !== 'undefined' && 'IntersectionObserver' in window
}

export default function useReveal() {
  const elementRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const [revealState, setRevealState] = useState(() => (
    prefersReducedMotion || !observerAvailable() ? 'static' : 'pending'
  ))

  useEffect(() => {
    if (prefersReducedMotion || !observerAvailable()) {
      setRevealState('static')
      return undefined
    }

    const element = elementRef.current
    if (!element) {
      setRevealState('static')
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      const entered = entries.some((entry) => entry.target === element && entry.isIntersecting)
      if (!entered) return
      setRevealState('visible')
      observer.unobserve(element)
    })

    observer.observe(element)
    return () => observer.disconnect()
  }, [prefersReducedMotion])

  return {
    ref: elementRef,
    className: revealState === 'pending' ? 'reveal-pending' : revealState === 'visible' ? 'reveal-visible' : '',
  }
}
