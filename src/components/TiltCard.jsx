import { useEffect, useRef } from 'react'
import useReducedMotion from '../hooks/useReducedMotion.js'

export default function TiltCard({ children, className = '' }) {
  const cardRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const resetTilt = () => {
    const card = cardRef.current
    if (!card) return
    card.classList.remove('is-active')
    card.classList.add('is-resetting')
    card.style.setProperty('--tilt-x', '0deg')
    card.style.setProperty('--tilt-y', '0deg')
    card.style.setProperty('--pointer-x', '50%')
    card.style.setProperty('--pointer-y', '50%')
  }

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || prefersReducedMotion) return

    const card = cardRef.current
    if (!card) return
    const bounds = card.getBoundingClientRect()
    if (bounds.width === 0 || bounds.height === 0) return

    const normalizedX = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
    const normalizedY = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
    const rotateX = (0.5 - normalizedY) * 12
    const rotateY = (normalizedX - 0.5) * 12

    card.classList.remove('is-resetting')
    card.classList.add('is-active')
    card.style.setProperty('--tilt-x', `${rotateX}deg`)
    card.style.setProperty('--tilt-y', `${rotateY}deg`)
    card.style.setProperty('--pointer-x', `${normalizedX * 100}%`)
    card.style.setProperty('--pointer-y', `${normalizedY * 100}%`)
  }

  useEffect(() => {
    if (prefersReducedMotion) resetTilt()
  }, [prefersReducedMotion])

  return (
    <div
      className={`tilt-card ${className}`}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') resetTilt()
      }}
      onPointerMove={handlePointerMove}
      ref={cardRef}
    >
      <div className="tilt-card-content">{children}</div>
    </div>
  )
}
