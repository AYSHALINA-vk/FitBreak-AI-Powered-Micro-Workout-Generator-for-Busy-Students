import { useRef, useState } from 'react'
import useReducedMotion from '../hooks/useReducedMotion.js'

const variants = {
  primary: 'bg-lime text-bg shadow-[0_8px_30px_color-mix(in_srgb,var(--color-lime)_20%,transparent)] hover:brightness-105',
  secondary: 'border border-border bg-card text-text hover:border-muted',
  ghost: 'text-text hover:bg-card',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  href,
  onClick,
  onPointerDown,
  ...props
}) {
  const Element = href ? 'a' : 'button'
  const [ripples, setRipples] = useState([])
  const nextRippleId = useRef(0)
  const prefersReducedMotion = useReducedMotion()

  const handlePointerDown = (event) => {
    onPointerDown?.(event)
    if (variant !== 'primary' || prefersReducedMotion) return

    const bounds = event.currentTarget.getBoundingClientRect()
    const rippleId = nextRippleId.current + 1
    nextRippleId.current = rippleId
    setRipples((current) => [...current, {
      id: rippleId,
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    }])
    window.setTimeout(() => {
      setRipples((current) => current.filter((ripple) => ripple.id !== rippleId))
    }, 650)
  }

  return (
    <Element
      className={`relative isolate inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 !text-lg font-semibold transition duration-200 motion-safe:active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-lime disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...(href ? { href } : { type })}
      onClick={onClick}
      onPointerDown={handlePointerDown}
      {...props}
    >
      {ripples.length > 0 && (
        <span aria-hidden="true" className="button-ripple-layer">
          {ripples.map((ripple) => (
            <span className="button-ripple" key={ripple.id} style={{ left: ripple.x, top: ripple.y }} />
          ))}
        </span>
      )}
      <span className="button-content">{children}</span>
    </Element>
  )
}
